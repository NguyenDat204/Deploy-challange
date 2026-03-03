const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// =============================================
// ROUTES
// =============================================

app.get('/', (req, res) => {
    res.json({
        message: '🐳 Hello from Docker Workshop!',
        workshop: 'From Code to Cloud - FPT University Da Nang',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development',
    });
});

// ❌ THIẾU: Health check endpoint
// TODO: Triển khai health check endpoint tại đây
// Yêu cầu:
// - Route: GET /health
// - Status code: 200
// - Response: JSON với status, uptime, timestamp

app.get('/api/info', (req, res) => {
    res.json({
        app: 'docker-workshop-starter',
        version: '1.0.0',
        node_version: process.version,
        hostname: os.hostname(),
        platform: os.platform(),
        memory: {
            total: `${Math.round(os.totalmem() / 1024 / 1024)} MB`,
            free: `${Math.round(os.freemem() / 1024 / 1024)} MB`,
        },
    });
});

const students = [
    { id: 1, name: 'Nguyen Van A', class: 'SE1234' },
    { id: 2, name: 'Tran Thi B', class: 'SE1234' },
    { id: 3, name: 'Le Van C', class: 'SE5678' },
];

app.get('/api/students', (req, res) => {
    res.json({ count: students.length, data: students });
});

app.get('/api/students/:id', (req, res) => {
    const student = students.find((s) => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
});

// =============================================
// START SERVER
// =============================================
// ❌ THIẾU: Lưu server reference để graceful shutdown
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});

// ❌ THIẾU: Graceful shutdown handlers
// TODO: Triển khai SIGTERM và SIGINT handlers
// Yêu cầu:
// - Lắng nghe SIGTERM signal (Docker stop)
// - Lắng nghe SIGINT signal (Ctrl+C)
// - Đóng server gracefully trước khi exit
// - Log thông báo shutdown
