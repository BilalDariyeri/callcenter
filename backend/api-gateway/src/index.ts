import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
// In a real monorepo setup, you'd import from '@callcenter/shared-libs'
// import { Logger } from '@callcenter/shared-libs';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors());
app.use(express.json());

// Health Check
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', service: 'api-gateway', timestamp: new Date().toISOString() });
});

// Mock Route Handlers / Proxies would go here
app.use('/api/auth', (req, res) => res.json({ msg: 'Proxied to Auth Service' }));
app.use('/api/ai', (req, res) => res.json({ msg: 'Proxied to AI Brain Service' }));
app.use('/api/communication', (req, res) => res.json({ msg: 'Proxied to Communication Service' }));

app.listen(PORT, () => {
  console.log(`[INFO] [api-gateway] Server is running on port ${PORT}`);
});
