// Shared Data Transfer Objects (DTOs) and Interfaces

export interface CustomerDTO {
  id: string;
  tenantId: string;
  name: string;
  phone: string;
  segment: 'New' | 'Regular' | 'VIP' | 'Churn Risk';
  lifetimeValue: number;
}

export interface CallEventDTO {
  callId: string;
  tenantId: string;
  customerId: string;
  status: 'Initiating' | 'Ringing' | 'In-Progress' | 'Completed' | 'Failed';
  startedAt: string;
}

export interface AIResponseDTO {
  text: string;
  latencyMs: number;
  intent: string;
  confidence: number;
}

// Simple Logger utility to ensure consistent log format across Node.js microservices
export const Logger = {
  info: (service: string, message: string, meta?: any) => {
    console.log(`[INFO] [${service}] ${message}`, meta ? meta : '');
  },
  error: (service: string, message: string, error?: any) => {
    console.error(`[ERROR] [${service}] ${message}`, error ? error : '');
  },
  warn: (service: string, message: string, meta?: any) => {
    console.warn(`[WARN] [${service}] ${message}`, meta ? meta : '');
  }
};
