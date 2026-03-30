"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 4001;
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-change-me';
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', service: 'auth-service' });
});
// Mock Login Endpoint
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'admin') {
        const token = jsonwebtoken_1.default.sign({ id: 1, role: 'admin', tenantId: 'tenant_demo' }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, user: { username } });
    }
    else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});
app.listen(PORT, () => {
    console.log(`[INFO] [auth-service] Server is running on port ${PORT}`);
});
