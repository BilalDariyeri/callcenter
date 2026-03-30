"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
// import { twilio } from 'twilio';
dotenv_1.default.config();
const app = (0, express_1.default)();
const httpServer = (0, http_1.createServer)(app);
const io = new socket_io_1.Server(httpServer, { cors: { origin: '*' } });
const PORT = process.env.PORT || 4002;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', service: 'communication-service' });
});
// WebHooks from Twilio/SIP Provider
app.post('/api/voice/webhook', (req, res) => {
    console.log('[INFO] [communication-service] Received incoming call Webhook');
    // Normally returns TwiML instructions
    res.status(200).send('<Response><Say>Connecting to AI Agent...</Say></Response>');
});
io.on('connection', (socket) => {
    console.log(`[INFO] [communication-service] WebSocket Client connected: ${socket.id}`);
    socket.on('disconnect', () => {
        console.log(`[INFO] [communication-service] WebSocket Client disconnected: ${socket.id}`);
    });
});
httpServer.listen(PORT, () => {
    console.log(`[INFO] [communication-service] Server is running on port ${PORT}`);
});
