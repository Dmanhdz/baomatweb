# 🔒 Brute-Force Protection Demo Guide

**Project**: Y Tế Gần Bạn + Custom Brute-Force Middleware  
**Location**: `C:\Users\admin\Desktop\about`

---

## ✅ Tính năng chính

### 1️⃣ **Dual-layer Attack Prevention**
- **Track IP attempts**: Block IP nếu spam từ 1 IP
- **Track User attempts**: Block account nếu spam vào 1 tài khoản
- **Layered security**: Ngăn cả attack kiểu "brute-force 1 account" và "spray attack multiple users"

### 2️⃣ **Sliding Window Algorithm**
- Mỗi failed login được ghi timestamp
- Window = 10 phút: chỉ đếm attempts trong 10 phút gần nhất
- Timestamp cũ tự động loại bỏ → hợp lý hơn fixed window

### 3️⃣ **Automatic Blocking & Reset**
- Quá 5 lần sai → block 60 giây
- Block hết hạn → auto-reset attempts về 0
- Không cần manual reset, thích hợp production

### 4️⃣ **Comprehensive Logging**
- `FAILED`: Ghi lại mỗi failed login (ipAttempts, userAttempts)
- `BLOCK_IP` / `BLOCK_USER`: Ghi lại khi trigger block
- `BLOCKED_IP` / `BLOCKED_USER`: Ghi lại khi request gặp block (track attacker)
- `SUCCESS`: Ghi lại khi login thành công (audit trail đầy đủ)
- **Log location**: `failed.log` ở thư mục gốc

### 5️⃣ **Clean IP Display**
- IPv6 loopback (`::1`) → normalize thành `127.0.0.1` (readable)
- x-forwarded-for support: khi deploy qua reverse proxy (Nginx, etc), sẽ lấy đúng client IP

---

## 🚀 Cách chạy

### Cài dependencies (nếu chưa)
```powershell
cd C:\Users\admin\Desktop\about
npm install
```

### Start server
```powershell
npm start
# hoặc: node server.js
```

Server sẽ lắng nghe tại `http://localhost:3000`

### Mở browser
```
http://localhost:3000
```

- Giao diện bản đồ + overlay đăng nhập sẽ hiển thị
- **Demo credentials**: username `admin`, password `123456`

---

## 🧪 Demo Scenario cho Giảng viên

### **Demo 1: Spam wrong password → Trigger IP block**

Chạy PowerShell script (gửi 7 lần mật khẩu sai):
```powershell
for ($i=1; $i -le 7; $i++) {
  $body = @{ username = "admin"; password = "wrong$i" } | ConvertTo-Json
  try {
    $r = Invoke-RestMethod -Uri http://localhost:3000/login -Method POST -Body $body -ContentType "application/json"
    Write-Host "Attempt $i: $(($r.message))"
  } catch {
    $sr = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    $data = $sr.ReadToEnd() | ConvertFrom-Json
    Write-Host "Attempt $i: $(($data.message))"
  }
  Start-Sleep -Milliseconds 500
}
```

**Kết quả mong đợi**:
- Attempt 1-5: `Sai tài khoản/mật khẩu. ipAttempts=N`
- Attempt 6-7: `IP quá nhiều lần sai. IP bị khóa. Thử lại sau 60 giây.`

### **Demo 2: Check log file**

```powershell
Get-Content C:\Users\admin\Desktop\about\failed.log
```

**Log output** (mẫu):
```
[2025-12-02T11:10:28.141Z] FAILED ip=127.0.0.1 user=admin ipAttempts=1 userAttempts=1
[2025-12-02T11:10:28.466Z] FAILED ip=127.0.0.1 user=admin ipAttempts=2 userAttempts=2
[2025-12-02T11:10:28.780Z] FAILED ip=127.0.0.1 user=admin ipAttempts=3 userAttempts=3
[2025-12-02T11:10:28.781Z] FAILED ip=127.0.0.1 user=admin ipAttempts=4 userAttempts=4
[2025-12-02T11:10:28.781Z] FAILED ip=127.0.0.1 user=admin ipAttempts=5 userAttempts=5
[2025-12-02T11:10:28.781Z] BLOCK_IP ip=127.0.0.1 user=admin duration=60s
[2025-12-02T11:10:29.096Z] BLOCKED_IP ip=127.0.0.1 user=admin remainingSecs=60
[2025-12-02T11:10:29.411Z] BLOCKED_IP ip=127.0.0.1 user=admin remainingSecs=59
...
[2025-12-02T11:11:34.789Z] SUCCESS ip=127.0.0.1 user=admin
```

**Giảng viên thấy gì?**
- ✅ Tính attempts riêng IP + User
- ✅ Khi trigger threshold → log `BLOCK_IP`
- ✅ Mỗi request bị block → log `BLOCKED_IP` (để track attacker)
- ✅ Login thành công → log `SUCCESS`
- ✅ Timestamps chính xác → thích hợp audit

### **Demo 3: Check status (in-memory store)**

```
http://localhost:3000/_status
```

**Output** (JSON):
```json
{
  "clientIp": "127.0.0.1",
  "store": {
    "ipAttempts": { "127.0.0.1": [timestamp1, timestamp2, ...] },
    "userAttempts": { "admin": [timestamp1, timestamp2, ...] },
    "ipBlocked": { "127.0.0.1": "50s remaining" },
    "userBlocked": { "admin": "45s remaining" }
  }
}
```

**Nói gì**: "Em dùng in-memory store để demo. Production sẽ dùng Redis để lưu trạng thái giữa restarts và support multi-instance."

---

## 💡 Trả lời câu hỏi của Giảng viên

### Q1: "Sao IP chỉ có `::1` trên demo?"
**A**: "Do chạy local nên Node.js trả về IPv6 loopback (`::1`). Server đã normalize thành `127.0.0.1` để dễ đọc log. Khi deploy qua Nginx/reverse proxy, sẽ lấy đúng client IP từ header `x-forwarded-for`."

### Q2: "Sliding window hay fixed window?"
**A**: "Em dùng **sliding window**. Mỗi failed attempt có timestamp, và hệ thống chỉ đếm attempts trong 10 phút gần nhất. Timestamp cũ tự động loại bỏ. Điều này hợp lý hơn fixed window vì attacker không thể bypass bằng cách chờ window reset."

### Q3: "Tracking IP hay user?"
**A**: "Em tracking **cả 2 (layered)**:
- **IP**: Nếu 1 IP spam nhiều user → block
- **User**: Nếu spam vào 1 tài khoản → block tài khoản
  
Ví dụ: Nếu attacker spray attack từ multiple IPs vào 1 account, tài khoản vẫn bị block. Nếu từ 1 IP spam nhiều user, IP bị block luôn."

### Q4: "In-memory store có vấn đề gì?"
**A**: "In-memory store sẽ mất khi server restart. Production nên dùng Redis:
- **Persistent**: Lưu data qua restart
- **Atomic ops**: INCR, EXPIRE commands
- **Multi-instance**: Share state giữa multiple server instances

Nhưng đối với demo standalone thì in-memory đủ để thấy logic."

### Q5: "Ngoài IP+user, còn gì nữa?"
**A**: "Em có thể nâng cao thêm:
- **CAPTCHA**: Sau 3 lần sai → hiển thị CAPTCHA
- **Account lock + email notification**: Inform user họ bị attack
- **Exponential backoff**: Block time tăng dần (60s → 120s → 300s)
- **Rate-limiter lib**: `express-rate-limit` hỗ trợ more patterns
- **Redis backend**: Đề tài lớn hơn, nhưng production-ready

Hiện tại tập trung vào sliding window + dual-track (IP+user) + logging → đủ để demo security mindset."

---

## 📁 File cấu trúc

```
about/
├── server.js           ← Backend: middleware brute-force + /login route
├── app.js              ← Frontend: login form → POST /login + show attempts/block time
├── index.html          ← GIS map page (unchanged)
├── about.html          ← About page (unchanged)
├── styles.css          ← Styles (unchanged)
├── package.json        ← Express dependency
├── failed.log          ← Auto-generated: login audit trail
└── DEMO_GUIDE.md       ← This file
```

---

## 🎓 Học thuật (để viết report)

**Brute-force attack**: Attacker thử tất cả combination username/password cho đến khi đúng.

**Mitigation**:
1. **Rate limit**: Giới hạn login attempts (5 attempts per IP/user per window)
2. **Exponential backoff**: Block time tăng sau mỗi lần vượt threshold
3. **Account lockout**: Khóa account sau attempts quá nhiều
4. **Logging & alerting**: Track suspicious activity, alert admin
5. **CAPTCHA**: Phòng chống automated attacks

**Thuật toán sliding window**:
- Giữ danh sách timestamp của mỗi failed attempt
- Mỗi request mới: loại bỏ timestamps nằm ngoài window (10 phút)
- So sánh count còn lại với threshold (5)
- Nếu vượt → block

**Tại sao layered (IP + user)?**
- **IP-based**: Ngăn "spray attacks" (attack nhiều accounts từ 1 IP)
- **User-based**: Ngăn "targeted attacks" (attack 1 account từ nhiều IPs)
- **Kết hợp**: Defense in depth

---

## ✨ Done!

Hệ thống sẵn sàng để demo. Mở browser → http://localhost:3000 → Login (admin/123456) → Hoặc test brute-force scenario.

Good luck! 🚀
