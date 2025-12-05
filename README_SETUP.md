## Brute-force Detection & Prevention – Docker & Fail2ban Setup

This document explains how to run the **Node.js web app + Fail2ban** demo and how to test both **application-layer** blocking (middleware) and **network-layer** blocking (Fail2ban).

---

### 1. Run the environment

Build and start both containers:

```bash
docker-compose up --build
```

- Service `web-app` listens on `http://localhost:3000`.
- Service `fail2ban` runs alongside it and monitors the shared log file.

The `./logs` folder on the host is bind-mounted into both containers:

- In `web-app` as `/usr/src/app/logs` (where `server.js` writes `logs/failed.log`).
- In `fail2ban` as `/var/log/web-app` (Fail2ban reads `/var/log/web-app/failed.log`).

Fail2ban configuration is provided by the `fail2ban-config` folder, mounted into the container at `/config/fail2ban-config`.

---

### 2. Application-layer blocking (middleware)

The Node.js app implements its own brute-force protection in `server.js`:

- It tracks failed login attempts per IP and per username in memory.
- After too many failures in a time window, the app starts returning HTTP `429` or `401` errors.
- There is also a `/login-secure` route with an additional `express-rate-limit` layer (5 requests per minute per IP).

**How to test:**

1. Open `http://localhost:3000` in your browser.
2. Use wrong credentials (`admin` / `wrongpass`) and submit the form multiple times.
3. Alternatively, spam the API directly from a terminal:

   ```bash
   for i in {1..10}; do \
     curl -s -X POST http://localhost:3000/login \
       -H "Content-Type: application/json" \
       -d '{"username":"admin","password":"wrong"}'; \
     echo; \
   done
   ```

4. After enough failed attempts (more than the configured thresholds), the application will start responding with `429` (too many requests / temporarily blocked).

If you want to test the secure endpoint, replace `/login` with `/login-secure` in the command above.

---

### 3. Network-layer blocking (Fail2ban)

Fail2ban watches the log file produced by the Node.js app:

- Log path inside `web-app` container: `/usr/src/app/logs/failed.log`.
- Log path inside `fail2ban` container: `/var/log/web-app/failed.log`.

`server.js` writes failed attempts like:

```text
[2023-10-27T10:00:00.000Z] FAILED ip=1.2.3.4 user=admin ipAttempts=... userAttempts=...
```

The Fail2ban filter `fail2ban-config/filter.d/node-login.conf` uses a regex that matches this pattern:

```text
^\[.*\] FAILED ip=<HOST> user=.*$
```

The jail `fail2ban-config/jail.local` defines:

- `maxretry = 5` (5 failed attempts from one IP),
- `findtime = 600` seconds (10-minute window),
- `bantime = 60` seconds (IP is banned for 1 minute),
- `action = iptables-allports` (block all ports for that IP).

**How to test Fail2ban:**

1. With `docker-compose up --build` already running, generate repeated failed logins (e.g. the `curl` loop above, more than 5 times from the same IP).
2. Check Fail2ban logs to confirm detection and banning:

   ```bash
   docker logs fail2ban
   ```

   Look for entries mentioning the `node-login` jail and banning a specific IP.

3. (Optional, on Linux) Inspect Fail2ban status inside the container:

   ```bash
   docker exec -it fail2ban fail2ban-client status node-login
   ```

   This shows the currently banned IPs and statistics for the `node-login` jail.

> Note: On Docker Desktop for Windows/macOS, Fail2ban cannot always manipulate the host firewall (iptables) directly. The logs will still clearly show detections and “ban” actions, which is sufficient to demonstrate network-layer protection for this assignment.


