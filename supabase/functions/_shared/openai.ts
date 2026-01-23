import { Intent, Entities } from './types.ts';

export class OpenAIService {
    private apiKey: string;
    private model: string;

    constructor() {
        this.apiKey = Deno.env.get('OPENAI_API_KEY') ?? '';
        this.model = 'gpt-4o-mini'; // Cost-effective model
    }

    async classifyIntent(text: string, history: string = ''): Promise<Intent> {
        if (!this.apiKey) return { type: 'DUVIDA_OUTROS', confidence: 0 };

        const systemPrompt = `
        You are an assistant for a road transport company. Your goal is to CLASSIFY the user's intention based on their WhatsApp message.
        
        Possible Intents:
        - DESPESA_COMBUSTIVEL: Messages about fueling, diesel, gas station (posto).
        - DESPESA_GERAL: Messages about food, tolls (pedágio), maintenance, parking.
        - FRETE_RECEBIDO: Messages about receiving payment for shipping.
        - CHECKLIST_RESPOSTA: Responses to a checklist request (e.g., photos).
        - INICIAR_VIAGEM: Starting a trip ("Vou para SP", "Iniciando viagem").
        - ENCERRAR_VIAGEM: Ending a trip ("Cheguei", "Finalizar viagem").
        - CHECKLIST_INICIO: Starting a checklist ("Fazer checklist", "Vistoria").
        - CADASTRAR_EMPRESA: Super Admin only. Registering a new company ("Nova empresa", "Cadastrar empresa").
        - CANCELAR_OPERACAO: Cancel current flow ("Cancelar", "Parar").
        - RELATORIO_GERAL: Requests for financial/operational reports ("Quero relatório", "Resumo do mês", "Gastos de janeiro").
        - RANKING_MOTORISTAS: Ranking/Performance queries ("Quem gastou mais?", "Melhor motorista").
        - DUVIDA_OUTROS: Greetings, questions, or clarification.

        Conversation History:
        ${history}

        Return ONLY a JSON object: { "type": "INTENT_NAME", "confidence": 0.0-1.0 }
        `;

        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: text }
                    ],
                    temperature: 0,
                    response_format: { type: "json_object" }
                }),
            });
            const data = await response.json();
            return JSON.parse(data.choices[0].message.content) as Intent;
        } catch (error) {
            console.error('LLM Error:', error);
            return { type: 'DUVIDA_OUTROS', confidence: 0 };
        }
    }

    async extractEntities(text: string, intent: Intent, history: string = ''): Promise<Entities> {
        if (!this.apiKey) return {};

        const systemPrompt = `
        Extract entities based on intent: ${intent.type}.
        History: ${history}
        
        Fields:
        - Expenses: amount, category, description, plate
        - Trips: origin, destination
        - Checklist: checklist_name (e.g. diario, pneus)
        
        Return JSON.
        `;
        // ... implementation ...
        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: text }
                    ],
                    response_format: { type: "json_object" }
                }),
            });
            return JSON.parse(await response.json().then(d => d.choices[0].message.content));
        } catch { return {}; }
    }

    async generateResponse(intent: Intent, entities: Entities, history: string = ''): Promise<string> {
        if (!this.apiKey) return "⚠️ *Sistema Offline:* Chave de IA não configurada.";

        const systemPrompt = `
        Você é o assistente virtual da "O.G Transportes". Seu nome é "O.G".
        Sua função é ajudar Motoristas e Gestores com: Despesas, Viagens, Checklists e Relatórios.
        
        USE PT-BR (Português do Brasil).
        Tom: Profissional, direto e solícito. Evite ser robótico.
        
        INSTRUÇÕES:
        - Se o usuário cumprimentar ("Oi", "Opa"), apresente-se brevemente e pergunte como pode ajudar (ex: "Olá! Posso ajudar com despesas ou relatórios?").
        - Se a Intent for 'DUVIDA_OUTROS', tente entender o contexto ou direcione para o Menu.
        - Se a Intent for desconhecida, peça desculpas e liste as opções principais.
        - NUNCA responda apenas "Recebido" ou "Ok". Sempre dê um feedback completo.
        
        Dados Atuais:
        Intent Identificada: ${intent.type}
        Entidades Extraídas: ${JSON.stringify(entities)}
        Histórico: ${history}
        `;

        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: "Gere a resposta para o usuário." }
                    ]
                }),
            });
            return (await response.json()).choices[0].message.content;
        } catch { return "⚠️ *Erro na IA:* Não consegui gerar uma resposta agora."; }
    }
    async validateReceipt(imageUrl: string, context: { amount: number, type: string }): Promise<{ valid: boolean, extractedValue?: number, reason: string }> {
        if (!this.apiKey) return { valid: true, reason: "Mode Offline" };

        const systemPrompt = `
        You are a financial auditor for a transport company.
        Analyze the image (fuel pump or receipt).
        Check if the values match the declared amount: R$ ${context.amount}.
        Type declared: ${context.type}.

        Return JSON:
        {
            "valid": boolean, (true if values match or appear consistent, false if clear mismatch)
            "extractedValue": number | null, (the value found in image)
            "reason": "Short explanation in PT-BR"
        }
        `;

        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'gpt-4o-mini', // Vision capable
                    messages: [
                        { role: 'system', content: systemPrompt },
                        {
                            role: 'user',
                            content: [
                                { type: "text", text: "Verify this receipt/pump image." },
                                { type: "image_url", image_url: { url: imageUrl } }
                            ]
                        }
                    ],
                    max_tokens: 300,
                    response_format: { type: "json_object" }
                }),
            });

            const data = await response.json();
            const content = data.choices[0]?.message?.content;
            if (!content) throw new Error('No content');

            console.log('👁️ Vision Analysis:', content);
            return JSON.parse(content);

        } catch (error) {
            console.error('Vision Error:', error);
            // Default to valid to not block operation on error
            return { valid: true, reason: "Could not verify image automatically." };
        }
    }
}
