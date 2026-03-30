import express, { Request, Response } from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
// import { twilio } from 'twilio';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });

const PORT = process.env.PORT || 4002;

app.use(cors());
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', service: 'communication-service' });
});

// WebHooks from Twilio/SIP Provider
app.post('/api/voice/webhook', (req: Request, res: Response) => {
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
