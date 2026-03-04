# 🛡️ Challenge C: Bổ Sung Healthcheck / Restart Policy

## 🎯 Mục tiêu

App Node.js đã Docker hóa nhưng **thiếu tính năng production-ready**. Nhiệm vụ:
1. Thêm **health check endpoint** vào app
2. Thêm **graceful shutdown** vào app
3. Thêm **HEALTHCHECK instruction** vào Dockerfile
4. Thêm **restart policy** vào docker-compose.yml
5. Chứng minh tất cả hoạt động bằng `docker ps` (healthy!)

---

## 📁 Files có sẵn (KHÔNG cần copy gì thêm)

```
challenge-c/
├── src/index.js            ← 🔧 SỬA FILE NÀY (thêm health + shutdown)
├── Dockerfile              ← 🔧 SỬA FILE NÀY (thêm HEALTHCHECK)
├── docker-compose.yml      ← 🔧 SỬA FILE NÀY (thêm restart)
├── package.json
├── package-lock.json
├── .dockerignore
└── CHALLENGE.md            ← Bạn đang đọc
```

---

## 📚 Kiến Thức Nền (Đọc trước khi code!)

### Healthcheck = Docker kiểm tra app CÒN SỐNG không

| Thuật ngữ | Giải thích |
|-----------|-----------|
| **healthy** | App trả lời OK → container bình thường |
| **unhealthy** | App không trả lời → Docker có thể restart |
| **health endpoint** | Một API route trả về status, VD: `GET /health` |

Docker HEALTHCHECK sử dụng các flag:
- `--interval` = kiểm tra mỗi bao lâu
- `--timeout` = chờ bao lâu trước khi coi là fail
- `--retries` = fail bao nhiêu lần thì đánh dấu unhealthy

### Restart Policy = TỰ KHỞI ĐỘNG LẠI khi crash

| Policy | Ý nghĩa |
|--------|---------|
| `no` | Không restart (mặc định) |
| `unless-stopped` | Restart tự động, TRỪ khi bạn dừng thủ công ✅ |

### Graceful Shutdown = TẮT SẠCH SẼ

Khi Docker gửi lệnh dừng → app nhận **signal SIGTERM** → app phải:
1. Ngừng nhận request mới
2. Xử lý xong request đang chạy
3. Đóng connections
4. Exit code 0

---

## 🔧 5 Nhiệm Vụ

### Task 1: Thêm `GET /health` endpoint vào `src/index.js`

**Yêu cầu:**
- Route: `GET /health`
- Response status: `200`
- Response body (JSON): phải có `status: 'ok'`, `uptime` (số giây app chạy), `timestamp`

**Test:** `curl http://localhost:3000/health` → `{"status":"ok","uptime":...,"timestamp":"..."}`

---

### Task 2: Thêm Graceful Shutdown vào `src/index.js`

**Yêu cầu:**
- Lưu kết quả `app.listen()` vào biến để có thể close server
- Lắng nghe signal `SIGTERM` → đóng server gracefully → exit sạch sẽ
- Lắng nghe signal `SIGINT` → tương tự

**Test:** `docker compose stop` → logs phải hiện message shutdown (không crash đột ngột).

---

### Task 3: Thêm HEALTHCHECK vào `Dockerfile`

**Yêu cầu:**
- Dùng `HEALTHCHECK` instruction (đặt trước `CMD`)
- Check endpoint `/health`
- interval: 30 giây, timeout: 3 giây, start-period: 5 giây, retries: 3

**Test:** `docker ps` → cột STATUS phải hiện `(healthy)`

----

### Task 4: Thêm Restart Policy vào `docker-compose.yml`

**Yêu cầu:**
- Thêm restart policy vào service `app`
- Policy: `unless-stopped`

**Test:** `docker compose kill app` → đợi 5 giây → `docker ps` → container tự restart!

> 💡 **Kill vs Stop:**
> - `docker compose kill` = SIGKILL (force crash) → container restart vì exit ≠ 0
> - `docker compose stop` = SIGTERM (graceful) → container dừng sạch, KHÔNG restart
> - Dùng `kill` để test restart policy, dùng `stop` để test graceful shutdown

---

### Task 5: Chứng Minh Tất Cả Hoạt Động

```bash
# Build & chạy
docker compose up -d --build

# Chờ cho healthcheck pass (interval=30s + start-period=5s)
sleep 35

# Verify
docker ps
# → STATUS: "Up ... (healthy)" ← PHẢI CÓ CHỮ "healthy"!

curl http://localhost:3000/health
# → {"status":"ok","uptime":...}

# Test restart
docker compose kill app
sleep 5
docker ps
# → Container mới xuất hiện (restarted!)

# Test graceful shutdown
docker compose stop app
docker compose logs app --tail 5
# → Phải thấy message "Shutting down..." (không phải crash)
```
---