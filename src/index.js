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

// ✅ TRIỂN KHAI: Health check endpoint
// Route: GET /health
// Status code: 200
// Response: JSON với status, uptime, timestamp
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    });
});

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
// ✅ TRIỂN KHAI: Lưu server reference để graceful shutdown
const server = app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});

// ✅ TRIỂN KHAI: Graceful shutdown handlers
// Lắng nghe SIGTERM signal (Docker stop) và SIGINT signal (Ctrl+C)
const gracefulShutdown = (signal) => {
    console.log(`\n🛑 Signal ${signal} received. Shutting down gracefully...`);
    server.close(() => {
        console.log('✅ Server closed.');
        process.exit(0);
    });

    // Nếu server không đóng kịp trong 10s, force exit
    setTimeout(() => {
        console.error('Could not close connections in time, forcefully shutting down');
        process.exit(1);
    }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
