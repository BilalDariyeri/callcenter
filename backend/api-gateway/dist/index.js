"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
// In a real monorepo setup, you'd import from '@callcenter/shared-libs'
// import { Logger } from '@callcenter/shared-libs';
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 4000;
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', service: 'api-gateway', timestamp: new Date().toISOString() });
});
// Mock Route Handlers / Proxies would go here
app.use('/api/auth', (req, res) => res.json({ msg: 'Proxied to Auth Service' }));
app.use('/api/ai', (req, res) => res.json({ msg: 'Proxied to AI Brain Service' }));
app.use('/api/communication', (req, res) => res.json({ msg: 'Proxied to Communication Service' }));
app.listen(PORT, () => {
    console.log(`[INFO] [api-gateway] Server is running on port ${PORT}`);
});
