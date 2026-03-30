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
export declare const Logger: {
    info: (service: string, message: string, meta?: any) => void;
    error: (service: string, message: string, error?: any) => void;
    warn: (service: string, message: string, meta?: any) => void;
};
