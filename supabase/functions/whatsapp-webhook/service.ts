import { createSupabaseClient } from '../_shared/supabaseClient.ts';
import { WhatsAppService } from '../_shared/whatsapp.ts';
import { OpenAIService } from '../_shared/openai.ts';
import { WebhookPayload } from '../_shared/types.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

export class AgentService {
    private supabase;
    private whatsapp;
    private openai;
    private adminSupabase;

    constructor(req: Request) {
        this.supabase = createSupabaseClient(req);
        this.whatsapp = new WhatsAppService();
        this.openai = new OpenAIService();
        this.adminSupabase = createClient(
            Deno.env.get('SUPABASE_URL') ?? '',
            Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
            { auth: { persistSession: false } }
        );
    }

    async processWebhook(payload: WebhookPayload) {
        console.log('🔍 WEBHOOK RECEIVED:', JSON.stringify(payload));

        if (payload.event !== 'messages.upsert') return;
        const data = payload.data;
        if (!data || !data.key || data.key.fromMe) return;
        const messageData = data.message;
        if (!messageData) return;

        // ... Media & Text Extraction ...
        let receiptUrl: string | null = null;
        let base64Image = data.base64 || messageData.base64;
        if (base64Image) {
            try {
                const binaryStr = atob(base64Image);
                const bytes = new Uint8Array(binaryStr.length);
                for (let i = 0; i < binaryStr.length; i++) { bytes[i] = binaryStr.charCodeAt(i); }
                const fromNumberDir = data.key.remoteJid.split('@')[0].replace(/\D/g, '');
                const fileName = `${fromNumberDir}/${Date.now()}_${Math.random().toString(36).substring(7)}.jpg`;
                const { error: uploadError } = await this.supabase.storage.from('media').upload(fileName, bytes, { contentType: 'image/jpeg', upsert: false });
                if (!uploadError) {
                    const { data: publicUrlData } = this.supabase.storage.from('media').getPublicUrl(fileName);
                    receiptUrl = publicUrlData.publicUrl;
                }
            } catch (err) { console.error('Failed to process image:', err); }
        }

        let text = '';
        if (messageData.imageMessage?.caption) text = messageData.imageMessage.caption;
        else if (messageData.conversation) text = messageData.conversation;
        else if (messageData.extendedTextMessage?.text) text = messageData.extendedTextMessage.text;
        else text = receiptUrl ? '[Image Received]' : '[Media/Other Message]';

        const fromJid = data.key.remoteJid;
        const fromNumber = fromJid.split('@')[0].replace(/\D/g, '');

        // Resolve Profile
        const { data: driverProfile } = await this.supabase
            .from('profiles')
            .select('id, company_id, full_name, role, preferences, last_login, email')
            .eq('phone', fromNumber)
            .single();

        if (!driverProfile) {
            await this.whatsapp.sendMessage(fromJid, `🚫 *Acesso Negado*\nTelefone não cadastrado.`);
            return;
        }

        // --- SCOPE & LOGGING ---
        let userRole = driverProfile.role ? driverProfile.role.toLowerCase() : 'driver';
        const viewingCompanyId = driverProfile.preferences?.viewing_company_id;
        const tenantId = (userRole === 'super_admin' && viewingCompanyId) ? viewingCompanyId : driverProfile.company_id;

        await this.supabase.from('messages').insert({
            company_id: driverProfile.company_id,
            contact_phone: fromNumber,
            direction: 'inbound',
            content: text,
            metadata: payload as any,
            user_id: driverProfile.id
        });

        const flowState = driverProfile.preferences?.flow_state;
        const loginState = driverProfile.preferences?.login_state;

        // --- 1. DAILY LOGIN GATEKEEPER ---
        const isLoggedIn = await this.checkLoginStatus(driverProfile);

        if (!isLoggedIn) {
            if (loginState === 'WAITING_PASSWORD') {
                await this.handleLoginAttempt(fromJid, text, driverProfile);
                return;
            } else {
                await this.updateState(driverProfile.id, driverProfile.preferences, null, 'WAITING_PASSWORD');
                await this.whatsapp.sendMessage(fromJid, `🔒 *Login Diário*\n\nBom dia, ${driverProfile.full_name?.split(' ')[0]}!\nPara acessar o sistema hoje, por favor digite sua *Senha*:`);
                return;
            }
        }

        // --- 2. INTENT CLASSIFICATION ---
        const { data: recentMessages } = await this.supabase.from('messages').select('direction, content').eq('contact_phone', fromNumber).order('created_at', { ascending: false }).limit(5);
        const history = recentMessages?.reverse().map(m => `${m.direction === 'inbound' ? 'User' : 'Assistant'}: ${m.content}`).join('\n') || '';

        let intent = { type: 'DUVIDA_OUTROS', confidence: 0 } as any;
        let entities = {} as any;
        const greetings = /^(oi|ola|olá|bom dia|boa tarde|menu)/i;
        const exitCommands = /^(cancelar|sair|parar|trocar|voltar|encerrar)/i;
        const downloadCommands = /^(baixar|download|arquivo|planilha|documento)/i;

        if (greetings.test(text) && !receiptUrl) {
            intent = { type: 'WELCOME', confidence: 1 };
        } else if (exitCommands.test(text)) {
            intent = { type: 'CANCELAR_OPERACAO', confidence: 1 };
        } else if (downloadCommands.test(text)) {
            await this.handleReportDownload(fromJid, driverProfile, tenantId);
            return;
        } else if (text !== '[Image Received]') {
            intent = await this.openai.classifyIntent(text, history);
            entities = await this.openai.extractEntities(text, intent, history);
        }

        console.log(`INTENT: ${intent.type} (${intent.confidence})`);

        // --- 3. CONTEXT SWITCHING ---
        const isNavigationIntent = ['WELCOME', 'CANCELAR_OPERACAO', 'TROCAR_EMPRESA', 'DESPESA_COMBUSTIVEL', 'DESPESA_GERAL', 'INICIAR_VIAGEM', 'CHECKLIST_INICIO', 'RELATORIO_GERAL'].includes(intent.type);
        const isReportLoop = (flowState?.step === 'CONFIRM_REPORT_SCOPE' && intent.type === 'RELATORIO_GERAL');

        if (flowState && flowState.step && isNavigationIntent && intent.confidence > 0.8 && !isReportLoop) {
            console.log('SWITCHING CONTEXT');
            await this.clearState(driverProfile.id);
        } else if (flowState && flowState.step) {
            console.log('CONTINUING FLOW');
            await this.handleFlow(fromJid, text, driverProfile, flowState, tenantId);
            return;
        }

        // --- 4. HANDLERS ---
        if (intent.type === 'CANCELAR_OPERACAO') { /* ...Same... */ await this.clearState(driverProfile.id); if (userRole === 'super_admin' && (text.toLowerCase().includes('sair') || text.toLowerCase().includes('trocar'))) { const newPrefs = { ...driverProfile.preferences, viewing_company_id: null }; await this.supabase.from('profiles').update({ preferences: newPrefs }).eq('id', driverProfile.id); await this.listCompaniesForSelection(fromJid, driverProfile); return; } await this.whatsapp.sendMessage(fromJid, "🛑 Operação parada."); return; }
        if (userRole === 'super_admin' && !viewingCompanyId) { await this.listCompaniesForSelection(fromJid, driverProfile); return; }

        const isAdmin = ['admin', 'manager', 'super_admin'].includes(userRole);
        if (['RELATORIO_GERAL', 'RANKING_MOTORISTAS', 'AVALIACAO_MOTORISTA', 'CADASTRAR_EMPRESA'].includes(intent.type) && !isAdmin) { await this.whatsapp.sendMessage(fromJid, `🔒 Restrito à Gestão.`); return; }

        let responseText = '';

        if (isAdmin && (intent.type === 'RELATORIO_GERAL' || intent.type === 'RANKING_MOTORISTAS')) {
            if (entities && entities.target_driver && entities.target_driver !== 'all') {
                await this.whatsapp.sendMessage(fromJid, "⏳ Gerando relatório inteligente...");
                const report = await this.generateReport(tenantId, entities, text, driverProfile);
                await this.whatsapp.sendMessage(fromJid, report);
                return;
            }
            const dateMention = entities.start_date ? 'do período solicitado' : 'deste mês';
            const state = { step: 'CONFIRM_REPORT_SCOPE', data: { initial_text: text, entities: entities } };
            await this.updateState(driverProfile.id, driverProfile.preferences, state);
            await this.whatsapp.sendMessage(fromJid, `📊 Entendido, vamos gerar o relatório ${dateMention}.\n\nDeseja filtrar por um motorista específico ou *posso executar o Geral agora?*`);
            return;
        }

        const operationalIntents = ['DESPESA_COMBUSTIVEL', 'DESPESA_GERAL', 'INICIAR_VIAGEM', 'CHECKLIST_INICIO'];
        if (isAdmin && operationalIntents.includes(intent.type)) { const category = intent.type === 'INICIAR_VIAGEM' ? 'trips' : intent.type === 'CHECKLIST_INICIO' ? 'checklists' : 'transactions'; await this.startSupervisorFlow(fromJid, driverProfile, category, tenantId); return; }

        if (intent.type === 'CADASTRAR_EMPRESA' && userRole === 'super_admin') { const initialState = { step: 'ASK_COMPANY_NAME', data: {} }; await this.updateState(driverProfile.id, driverProfile.preferences, initialState); responseText = "🏢 *Cadastro de Nova Empresa*\n\nQual é o *Nome Fantasia* da empresa?"; }
        else if (receiptUrl) { responseText = "📷 Recebi foto."; }
        else if (['DESPESA_COMBUSTIVEL', 'DESPESA_GERAL'].includes(intent.type) && intent.confidence > 0.6) {
            responseText = await this.handleTransactionInput(fromJid, driverProfile, intent, entities, text);
        }
        else {
            switch (intent.type) {
                case 'WELCOME':
                    let companyName = "Sua Empresa";
                    if (tenantId) { const { data: c } = await this.supabase.from('companies').select('name').eq('id', tenantId).single(); if (c) companyName = c.name; }
                    if (isAdmin) {
                        responseText = `Olá Gestor! Você está gerenciando: *${companyName}*\n\n*Painel Administrativo:*\n📊 Relatórios\n`;
                        if (userRole === 'super_admin') responseText += `🏢 Cadastrar Empresa\n🔄 Trocar Empresa\n\n`;
                        responseText += `*Auditoria (Visão):*\n⛽ Abastecimentos\n🍔 Despesas\n🛣️ Viagens\n📋 Checklists`;
                    } else { responseText = `Olá Motorista! 🚚\n\n⛽ Abastecimento\n🍔 Despesas\n🛣️ Viagens\n📋 Checklists`; }
                    break;
                default: responseText = await this.openai.generateResponse(intent, entities, history);
            }
        }
        await this.whatsapp.sendMessage(fromJid, `👤 ${driverProfile.full_name?.split(' ')[0]} \n────────────────\n${responseText}`);
    }

    // --- METHODS ---

    async handleReportDownload(to: string, profile: any, tenantId: string) {
        const lastParams = profile.preferences?.last_report_params;
        if (!lastParams) { await this.whatsapp.sendMessage(to, "⚠️ Nenhum relatório recente para baixar. Gere um primeiro."); return; }
        await this.whatsapp.sendMessage(to, "⏳ Gerando arquivo CSV (Excel)...");

        const { entities, originalText, target_driver } = lastParams;
        let driverFilter = null;
        if (target_driver && target_driver !== 'all') { const { data: d } = await this.supabase.from('profiles').select('id').eq('company_id', tenantId).ilike('full_name', `%${target_driver}%`).limit(1).single(); if (d) driverFilter = d.id; }
        let query = this.supabase.from('transactions').select('date, category, amount, description, driver_id(full_name), status').eq('company_id', tenantId);
        if (driverFilter) query = query.eq('driver_id', driverFilter);
        query = query.limit(500).order('date', { ascending: false });

        const { data: txs } = await query;
        if (!txs || txs.length === 0) { await this.whatsapp.sendMessage(to, "❌ Nenhum dado encontrado."); return; }

        // CSV WITH SEMICOLON AND BOM FOR EXCEL
        const BOM = "\uFEFF";
        let csvContent = BOM + "Data;Categoria;Valor;Descricao;Motorista;Status\n";

        txs.forEach((t: any) => {
            const line = [
                t.date,
                t.category,
                String(t.amount).replace('.', ','), // Brazilian Decimal
                `"${(t.description || '').replace(/"/g, '""')}"`,
                `"${(t.driver_id?.full_name || 'Desconhecido').replace(/"/g, '""')}"`,
                t.status
            ].join(';'); // Semicolon
            csvContent += line + "\n";
        });

        const filename = `relatorios/Relatorio_${Date.now()}.csv`;
        const { error: uploadError } = await this.supabase.storage.from('reports').upload(filename, csvContent, { contentType: 'text/csv; charset=utf-8' });

        if (uploadError) { console.error('Upload CSV error', uploadError); await this.whatsapp.sendMessage(to, "❌ Erro ao salvar arquivo."); return; }

        const { data: publicUrlData } = this.supabase.storage.from('reports').getPublicUrl(filename);
        await this.whatsapp.sendMessage(to, `📄 *Arquivo Pronto!*\nCompatível com Excel.\nBaixe aqui: ${publicUrlData.publicUrl}`);
    }

    async handleFlow(to: string, input: string, profile: any, state: any, tenantId: string) {
        try {
            if (state.step === 'CONFIRM_REPORT_SCOPE') {
                console.log('HANDLING REPORT SCOPE INPUT:', input);
                const normalized = input.toLowerCase();
                // Improved check for "pode executar"
                if (normalized.includes('pode') || normalized.includes('executa') || normalized.includes('geral') || normalized.includes('sim')) {
                    await this.whatsapp.sendMessage(to, "⏳ Processando relatório geral...");
                    const report = await this.generateReport(tenantId, { ...state.data.entities, target_driver: 'all' }, state.data.initial_text, profile);
                    await this.whatsapp.sendMessage(to, report);
                } else {
                    await this.whatsapp.sendMessage(to, `⏳ Buscando dados de "${input}"...`);
                    const report = await this.generateReport(tenantId, { ...state.data.entities, target_driver: input }, state.data.initial_text, profile);
                    await this.whatsapp.sendMessage(to, report);
                }
                await this.clearState(profile.id);
                return;
            }
            // ... (others)
            if (state.step === 'SELECT_COMPANY') { const index = parseInt(input.trim()) - 1; const companies = state.data.companies; if (!companies || index < 0 || index >= companies.length) { await this.whatsapp.sendMessage(to, "⚠️ Número inválido."); return; } const selectedCompany = companies[index]; const prefs = profile.preferences || {}; prefs.viewing_company_id = selectedCompany.id; prefs.flow_state = null; await this.supabase.from('profiles').update({ preferences: prefs }).eq('id', profile.id); await this.whatsapp.sendMessage(to, `✅ Conectado a: *${selectedCompany.name}*\n\nDigite "Menu" para ver as opções.`); return; }
            if (state.step === 'SELECT_DRIVER') { await this.handleSupervisorSelection(to, input, profile, state, tenantId); return; }
            if (state.step.startsWith('ASK_')) { await this.handleRegistrationFlow(to, input, profile, state); return; }
        } catch (error) { console.error('HANDLE FLOW ERROR:', error); await this.whatsapp.sendMessage(to, "❌ Ocorreu um erro técnico."); await this.clearState(profile.id); }
    }

    async generateReport(tenantId: string, entities: any, originalText: string, profile: any): Promise<string> {
        // KEY CHECK
        const apiKey = Deno.env.get('OPENAI_API_KEY');
        if (!apiKey) {
            console.error('ERROR: OPENAI_API_KEY is missing in Environment Variables.');
            return "❌ Erro: Chave de API da OpenAI não configurada. Contacte o administrador.";
        }

        try {
            const prefs = profile.preferences || {};
            prefs.last_report_params = { entities, originalText, target_driver: entities.target_driver };
            await this.supabase.from('profiles').update({ preferences: prefs }).eq('id', profile.id);

            let driverFilter = null;
            if (entities.target_driver && entities.target_driver !== 'all') { const { data: d } = await this.supabase.from('profiles').select('id').eq('company_id', tenantId).ilike('full_name', `%${entities.target_driver}%`).limit(1).single(); if (d) driverFilter = d.id; }
            let query = this.supabase.from('transactions').select('date, category, amount, description, driver_id(full_name)').eq('company_id', tenantId);
            if (driverFilter) query = query.eq('driver_id', driverFilter);
            query = query.limit(30);

            const { data: txs } = await query;
            const prompt = `Data: ${JSON.stringify(txs)}. User Request: "${originalText}". Report in PT-BR. Focus on totals.`;

            const completion = await fetch('https://api.openai.com/v1/chat/completions', { method: 'POST', headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'gpt-4o', messages: [{ role: 'system', content: prompt }] }) });
            const completionJson = await completion.json();

            if (completionJson.error) {
                console.error('OPENAI ERROR:', completionJson.error);
                return `❌ Erro OpenAI: ${completionJson.error.message}`;
            }

            return completionJson.choices[0].message.content + "\n\n📄 *Dica:* Digite *'Baixar'* para receber a planilha completa (CSV).";
        } catch (e) {
            console.error('GENERATE REPORT ERROR:', e);
            return "Erro ao gerar relatório. Tente novamente.";
        }
    }

    // ... (Keep existing methods: checkLoginStatus, handleLoginAttempt, etc.) ...
    async checkLoginStatus(p: any): Promise<boolean> { if (!p.last_login) return false; return new Date(p.last_login).toISOString().split('T')[0] === new Date().toISOString().split('T')[0]; }
    async handleLoginAttempt(to: string, password: string, profile: any) { const { data, error } = await this.supabase.auth.signInWithPassword({ email: profile.email, password: password }); if (error || !data.user) { await this.whatsapp.sendMessage(to, "❌ *Senha Incorreta.*"); return; } await this.supabase.from('profiles').update({ last_login: new Date().toISOString() }).eq('id', profile.id); await this.supabase.from('login_logs').insert({ user_id: profile.id, company_id: profile.company_id, success: true, method: 'whatsapp' }); await this.updateState(profile.id, profile.preferences, null, null); await this.whatsapp.sendMessage(to, `🔓 *Acesso Liberado!*\nDigite "Menu".`); }
    async updateState(userId: string, currentPrefs: any, flowState: any, loginState: string | null = null) { const prefs = currentPrefs || {}; if (flowState !== undefined) prefs.flow_state = flowState; if (loginState !== undefined) prefs.login_state = loginState; await this.supabase.from('profiles').update({ preferences: prefs }).eq('id', userId); }
    async clearState(userId: string) { const { data: p } = await this.supabase.from('profiles').select('preferences').eq('id', userId).single(); const prefs = p?.preferences || {}; prefs.flow_state = null; prefs.login_state = null; await this.supabase.from('profiles').update({ preferences: prefs }).eq('id', userId); }
    async listCompaniesForSelection(to: string, profile: any) { const { data: companies } = await this.supabase.from('companies').select('id, name').limit(20); let msg = `🌎 *Painel Super Admin*\nSelecione uma empresa:\n\n`; companies?.forEach((c: any, i: number) => { msg += `${i + 1}. ${c.name}\n`; }); msg += `\nDigite o *Número*.`; const state = { step: 'SELECT_COMPANY', data: { companies } }; await this.updateState(profile.id, profile.preferences, state); await this.whatsapp.sendMessage(to, msg); }
    async startSupervisorFlow(to: string, profile: any, category: string, tenantId: string) { const { data: drivers } = await this.supabase.from('profiles').select('id, full_name, phone').eq('company_id', tenantId).eq('role', 'driver').limit(10); if (!drivers || drivers.length === 0) { await this.whatsapp.sendMessage(to, "⚠️ Nenhum motorista encontrado."); return; } let msg = `📋 Selecione o Motorista:\n\n`; drivers.forEach((d: any, i: number) => { msg += `${i + 1}. ${d.full_name} (${d.phone?.slice(-4)})\n`; }); msg += `\nDigite o *Número*.`; const state = { step: 'SELECT_DRIVER', data: { category, drivers } }; await this.updateState(profile.id, profile.preferences, state); await this.whatsapp.sendMessage(to, msg); }
    async handleSupervisorSelection(to: string, input: string, profile: any, state: any, tenantId: string) { const index = parseInt(input.trim()) - 1; const drivers = state.data.drivers; if (!drivers || index < 0 || index >= drivers.length) { await this.whatsapp.sendMessage(to, "⚠️ Número inválido."); return; } const selectedDriver = drivers[index]; const category = state.data.category; let report = ''; if (category === 'transactions' || category === 'fuel') { const { data: txs } = await this.supabase.from('transactions').select('date, description, amount').eq('driver_id', selectedDriver.id).eq('company_id', tenantId).order('date', { ascending: false }).limit(5); report = `📊 *Últimas Despesas de ${selectedDriver.full_name}:*\n`; txs?.forEach((t: any) => report += `- ${t.date}: ${t.description} (R$ ${t.amount})\n`); if (!txs?.length) report += "Nenhuma despesa recente."; } else { report = "Função em construção."; } await this.whatsapp.sendMessage(to, report); await this.clearState(profile.id); }
    async handleRegistrationFlow(to: string, input: string, profile: any, state: any) { /* Same */ const data = state.data; let nextStep = null; let reply = ''; switch (state.step) { case 'ASK_COMPANY_NAME': data.name = input; nextStep = 'ASK_CNPJ'; reply = `Certo, empresa "${input}".\nAgora digite o *CNPJ* (somente números):`; break; case 'ASK_CNPJ': const cnpj = input.replace(/\D/g, ''); if (cnpj.length < 10) { await this.whatsapp.sendMessage(to, "⚠️ CNPJ inválido ou muito curto. Tente novamente."); return; } data.cnpj = cnpj; nextStep = 'ASK_OWNER_NAME'; reply = `CNPJ ${data.cnpj} salvo.\nQual o *Nome Completo* do Gestor Responsável?`; break; case 'ASK_OWNER_NAME': data.owner_name = input; nextStep = 'ASK_OWNER_EMAIL'; reply = `Gestor: ${input}.\nQual o *E-mail* dele (será usado para login)?`; break; case 'ASK_OWNER_EMAIL': data.email = input.trim().toLowerCase(); nextStep = 'ASK_OWNER_PHONE'; reply = `E-mail: ${data.email}.\nPor fim, qual o *WhatsApp* do gestor (com DDD, ex: 11999998888)?`; break; case 'ASK_OWNER_PHONE': data.phone = input.replace(/\D/g, ''); try { reply = await this.executeCompanyCreation(data); await this.clearState(profile.id); await this.whatsapp.sendMessage(to, reply); return; } catch (e: any) { reply = `❌ Erro: ${e.message}\nTente novamente ou "Cancelar".`; nextStep = 'ASK_OWNER_PHONE'; } break; } if (nextStep) { await this.updateState(profile.id, profile.preferences, { step: nextStep, data }); await this.whatsapp.sendMessage(to, reply); } }
    async executeCompanyCreation(data: any): Promise<string> { /* Same */ const { data: company, error: companyError } = await this.supabase.from('companies').insert({ name: data.name, cnpj: data.cnpj, subscription_tier: 'pro' }).select().single(); if (companyError || !company) throw new Error('Falha ao criar empresa.'); const password = Math.random().toString(36).slice(-8) + "!1Aa"; const { data: user, error: authError } = await this.adminSupabase.auth.admin.createUser({ email: data.email, password: password, email_confirm: true, user_metadata: { full_name: data.owner_name } }); if (authError || !user.user) throw new Error(`Erro Auth: ${authError?.message}`); const { error: profileError } = await this.supabase.from('profiles').insert({ id: user.user.id, company_id: company.id, full_name: data.owner_name, email: data.email, phone: data.phone, role: 'owner' }); if (profileError) throw new Error('Falha ao criar perfil.'); return `✅ *Empresa Criada!*\n🏢 ${company.name}\n👤 ${data.owner_name}\n📧 ${data.email}\n🔑 ${password}`; }
}
