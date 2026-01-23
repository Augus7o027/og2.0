export class WhatsAppService {
    private apiKey: string;
    private baseUrl: string;
    private instanceName: string;

    constructor() {
        this.apiKey = Deno.env.get('EVOLUTION_API_KEY') ?? '';
        this.baseUrl = Deno.env.get('EVOLUTION_API_URL') ?? ''; // e.g., https://api.yoursdomain.com
        this.instanceName = Deno.env.get('EVOLUTION_INSTANCE_NAME') ?? 'MyInstance';
    }

    async sendMessage(to: string, text: string) {
        if (!this.apiKey || !this.baseUrl) {
            console.log('[MOCK] Evolution API Config missing. Would send:', text, 'to', to);
            return;
        }

        // Evolution API usually expects "remoteJid" or just "number" dependent on version. 
        // Assuming "number" (phone without @s.whatsapp.net) or full JID.
        // Let's assume the input 'to' is the full JID (e.g., 5511999999999@s.whatsapp.net) or we append it.

        let remoteJid = to;
        if (!remoteJid.includes('@s.whatsapp.net')) {
            remoteJid = `${remoteJid}@s.whatsapp.net`;
        }

        const cleanBaseUrl = this.baseUrl.replace(/\/$/, '');
        const url = `${cleanBaseUrl}/message/sendText/${this.instanceName}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'apikey': this.apiKey,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                number: remoteJid,
                text: text,
                delay: 1200,
                linkPreview: true
            }),
        });

        if (!response.ok) {
            const error = await response.text();
            console.error('Evolution API Error:', error);
            // Don't throw to avoid crashing the whole function for a failed send
        }

        return await response.json().catch(() => ({}));
    }

    async markAsRead(messageId: string, remoteJid: string) {
        if (!this.apiKey || !this.baseUrl) return;

        // Evolution check url
        // Example: /chat/markMessageAsRead/:instance
    }
}
