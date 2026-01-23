// Shared Types for Agent

export interface Intent {
    type: 'DESPESA_COMBUSTIVEL' | 'DESPESA_GERAL' | 'FRETE_RECEBIDO' | 'CHECKLIST_RESPOSTA' | 'DUVIDA_OUTROS';
    confidence: number;
}

export interface Entities {
    amount?: number;
    category?: string;
    description?: string;
    plate?: string;
    trip_id?: string;
    checklist_id?: string;
    date?: string;
    origin?: string;
    destination?: string;
}

// Evolution API Webhook Payload (Simplified)
export interface WebhookPayload {
    event: string;
    instance: string;
    data: {
        key: {
            remoteJid: string;
            fromMe: boolean;
            id: string;
        };
        pushName?: string;
        message: {
            conversation?: string;
            extendedTextMessage?: {
                text: string;
            };
            imageMessage?: {
                caption?: string;
                jpegThumbnail?: string; // Small thumbnail
                url?: string;
                mimetype?: string;
            };
            audioMessage?: any;
            base64?: string; // Sometimes Evolution puts it here inside message
        };
        messageType: string;
        base64?: string; // Often here at root of data if "Webhook Base64" is ON
    };
    sender?: string;
}
