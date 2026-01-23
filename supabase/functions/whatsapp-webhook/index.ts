import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { AgentService } from "./service.ts";

console.log("Hello from Functions!")

serve(async (req) => {
    // CORS Headers - Vital for some external webhooks
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    }

    // Handle CORS Preflight
    if (req.method === 'OPTIONS') {
        return new Response('ok', { headers: corsHeaders })
    }

    try {
        console.log(`🚀 REQUEST RECEIVED: ${req.method} ${req.url}`);

        // 1. WhatsApp Verify (GET)
        if (req.method === 'GET') {
            const url = new URL(req.url);
            const mode = url.searchParams.get('hub.mode');
            const token = url.searchParams.get('hub.verify_token');
            const challenge = url.searchParams.get('hub.challenge');

            // @ts-ignore
            if (mode === 'subscribe' && token === Deno.env.get('WHATSAPP_VERIFY_TOKEN')) {
                console.log("Webhook verified!");
                return new Response(challenge, { status: 200, headers: corsHeaders });
            }
            return new Response('Forbidden', { status: 403, headers: corsHeaders });
        }

        // 2. Event Notification (POST)
        if (req.method === 'POST') {
            const payload = await req.json();
            const payloadStr = JSON.stringify(payload);
            console.log('📦 PAYLOAD:', payloadStr.substring(0, 500)); // Log first 500 chars

            const agent = new AgentService(req);

            // Process
            await agent.processWebhook(payload);

            return new Response('OK', { status: 200, headers: corsHeaders });
        }

        return new Response('Method Not Allowed', { status: 405, headers: corsHeaders });

    } catch (error: any) {
        console.error('❌ FATAL ERROR:', error.message)
        return new Response(JSON.stringify({ error: error.message }), {
            headers: { "Content-Type": "application/json", ...corsHeaders },
            status: 400,
        })
    }
})
