"use strict";
// Shared Data Transfer Objects (DTOs) and Interfaces
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logger = void 0;
// Simple Logger utility to ensure consistent log format across Node.js microservices
exports.Logger = {
    info: (service, message, meta) => {
        console.log(`[INFO] [${service}] ${message}`, meta ? meta : '');
    },
    error: (service, message, error) => {
        console.error(`[ERROR] [${service}] ${message}`, error ? error : '');
    },
    warn: (service, message, meta) => {
        console.warn(`[WARN] [${service}] ${message}`, meta ? meta : '');
    }
};
