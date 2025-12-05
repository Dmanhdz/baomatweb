## Brute-force Detection & Prevention Demo

This project is a small Node.js/Express application used to demonstrate **brute-force detection & prevention** at two layers:

- **Application layer**: in-memory tracking of failed attempts per IP/username and an optional `express-rate-limit` middleware on `/login-secure`.
- **System layer**: **Fail2ban** watching the login log file and banning abusive IPs from the host firewall.

The app exposes a simple login endpoint used by the frontend map application.

---

### 1. Project structure (important folders)

- `server.js` – Express server, brute-force logic, logging, `/login` and `/login-secure` routes.
- `public/` – static frontend files (`index.html`, `about.html`, `styles.css`, `app.js`).
- `logs/failed.log` – created at runtime by Winston with clean failed-login lines (for Fail2ban).
- `fail2ban-config/`
  - `filter.d/node-login.conf` – Fail2ban regex for failed logins.
  - `jail.local` – Fail2ban jail that bans after **3** failed attempts in **60s** for **600s**.
- `Dockerfile` – container image for the Node.js app (`node:18-alpine`).
- `docker-compose.yml` – runs **Node app + Fail2ban** with a shared log volume.

---

### 2. Running locally without Docker

```bash
npm install
npm start
```

Then open `http://localhost:3000` in your browser.

- Frontend calls `POST /login` by default (see `public/app.js`).
- To test the secure route instead, change `LOGIN_ENDPOINT` in `public/app.js` to `/login-secure` and reload.

---

### 3. Running with Docker & Docker Compose

Build and run both services (Node app + Fail2ban):

```bash
docker-compose up --build
```

This will:

- Build the Node app image from the `Dockerfile` (`node:18-alpine` base).
- Start the app on port **3000** (mapped to host).
- Start **Fail2ban** using image `lscr.io/linuxserver/fail2ban:latest`.
- Mount a shared named volume `app-logs`:
  - In the app container as `/usr/src/app/logs` (where Winston writes `failed.log`).
  - In the Fail2ban container as `/var/log/app` (where Fail2ban reads `failed.log`).

Fail2ban uses `fail2ban-config/jail.local` and `fail2ban-config/filter.d/node-login.conf` (mounted at `/config` inside the Fail2ban container).

> **Note about IP blocking in Docker:**  
> On a **Linux host with Docker** and `network_mode: "host"` for Fail2ban, banned IPs can be blocked at the host firewall level.  
> On **Windows/macOS Docker Desktop**, host networking and firewall integration are limited – you will still see Fail2ban detect and *log* bans, but it may not fully block client IPs at the OS level. This is acceptable for demo/educational purposes.

---

### 4. Log format for Fail2ban

Failed logins are written by Winston to `logs/failed.log` with this pattern:

```text
[YYYY-MM-DD HH:mm:ss] - Failed login: <username> from IP: <ip-address>
```

Example:

```text
[2023-10-27 10:00:00] - Failed login: admin from IP: 192.168.1.5
```

The Fail2ban filter `node-login.conf` matches that format and the jail in `jail.local` bans after:

- `maxretry = 3`
- `findtime = 60` seconds
- `bantime = 600` seconds

---

### 5. Application-layer protection (`/login-secure`)

There are two login endpoints:

- `/login` – uses the in-memory brute-force detection (sliding window per IP and per username).
- `/login-secure` – **same logic as `/login`** plus an `express-rate-limit` middleware:
  - `windowMs = 60 * 1000` (1 minute)
  - `max = 5` requests per IP per minute

You can switch the frontend to `/login-secure` by editing `public/app.js`:

```javascript
const LOGIN_ENDPOINT = "/login-secure";
```

This allows you to compare:

- Application-layer rate limiting vs.
- System-layer IP banning with Fail2ban.

---

### 6. Simulating brute-force attacks

You can trigger brute-force attempts either with **curl** or **Hydra**.

#### 6.1 Using curl (simple loop)

Send repeated wrong passwords to `/login`:

```bash
for i in {1..10}; do \
  curl -s -X POST http://localhost:3000/login \
    -H "Content-Type: application/json" \
    -d '{"username":"admin","password":"wrongpass"}'; \
  echo; \
done
```

Observe:

- HTTP `401` responses at first,
- then `429` once the in-memory brute-force logic blocks the IP/username,
- and failed-login entries in `logs/failed.log` for Fail2ban.

To test `/login-secure`, just replace the URL:

```bash
for i in {1..10}; do \
  curl -s -X POST http://localhost:3000/login-secure \
    -H "Content-Type: application/json" \
    -d '{"username":"admin","password":"wrongpass"}'; \
  echo; \
done
```

You should hit the rate limit (HTTP `429`) after 5 requests per minute from the same IP.

#### 6.2 Using Hydra (more realistic brute-force)

Example Hydra command against `/login` using JSON POST:

```bash
hydra -l admin -P passwords.txt \
  http-post-form \
  "http://localhost:3000/login:/:{\"username\":\"^USER^\",\"password\":\"^PASS^\"}:F=401" \
  -V
```

- `passwords.txt` – wordlist of candidate passwords.
- `F=401` – treat HTTP 401 as login failure (adjust if needed).

Hydra will generate many requests; you can watch Fail2ban logs (inside the Fail2ban container) to see IPs being banned after 3 failed attempts in 60s.

> Note: Crafting the exact Hydra command for JSON APIs can be tricky; for a simpler form-style endpoint you can change the backend and use `username=^USER^&password=^PASS^` instead.

---

### 7. Where to look when demoing

- **Frontend:** `http://localhost:3000` – login overlay + map app.
- **App logs:** `logs/failed.log` (host) or `/usr/src/app/logs/failed.log` (inside app container).
- **Fail2ban config:** `fail2ban-config/jail.local`, `fail2ban-config/filter.d/node-login.conf`.
- **Fail2ban status (inside container):**

```bash
docker exec -it fail2ban-node-demo fail2ban-client status node-login
```

This command shows currently banned IPs and overall statistics for the `node-login` jail.


