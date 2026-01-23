import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'

export default function WhatsAppSettings() {
    const navigate = useNavigate()

    return (
        <div className="flex flex-col min-h-screen pb-24">
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center gap-3 mb-2">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10">
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-xl font-bold">WhatsApp Business</h1>
                </div>
            </header>

            <main className="p-4 space-y-6">
                {/* Status Card */}
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5 flex items-start gap-4">
                    <div className="size-10 bg-emerald-500 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20">
                        <Icon name="check" className="text-white text-xl" />
                    </div>
                    <div>
                        <h3 className="font-bold text-emerald-600 dark:text-emerald-400 text-lg">Conectado</h3>
                        <p className="text-sm text-emerald-800 dark:text-emerald-300/80 mt-1">
                            A integração com a Meta Cloud API está ativa e operando normalmente.
                        </p>
                    </div>
                </div>

                {/* Configuration Form */}
                <section className="space-y-4">
                    <h2 className="font-bold text-lg">Credenciais da API</h2>

                    <div className="space-y-4 bg-white dark:bg-card-dark p-5 rounded-2xl border border-slate-100 dark:border-white/5 shadow-sm">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Phone Number ID
                            </label>
                            <input
                                type="text"
                                value="384729384723984"
                                readOnly
                                className="w-full bg-slate-100 dark:bg-surface-dark border-none rounded-xl px-4 py-3 text-sm font-mono text-slate-600 dark:text-slate-400 focus:ring-2 focus:ring-primary"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                WhatsApp Business Account ID
                            </label>
                            <input
                                type="text"
                                value="9283749283749283"
                                readOnly
                                className="w-full bg-slate-100 dark:bg-surface-dark border-none rounded-xl px-4 py-3 text-sm font-mono text-slate-600 dark:text-slate-400 focus:ring-2 focus:ring-primary"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Access Token (Permanente)
                            </label>
                            <div className="relative">
                                <input
                                    type="password"
                                    value="EAAG..."
                                    readOnly
                                    className="w-full bg-slate-100 dark:bg-surface-dark border-none rounded-xl px-4 py-3 text-sm font-mono text-slate-600 dark:text-slate-400 focus:ring-2 focus:ring-primary"
                                />
                                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary">
                                    <Icon name="visibility" />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Webhook Settings */}
                <section className="space-y-4">
                    <h2 className="font-bold text-lg">Webhook</h2>

                    <div className="bg-white dark:bg-card-dark p-5 rounded-2xl border border-slate-100 dark:border-white/5 shadow-sm space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold text-sm">Recebimento de Mensagens</h3>
                                <p className="text-xs text-slate-500">Notificar quando uma mensagem chegar</p>
                            </div>
                            <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 size-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-white/5">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Callback URL
                            </label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value="https://api.og2.com/webhooks/whatsapp"
                                    readOnly
                                    className="flex-1 bg-slate-100 dark:bg-surface-dark border-none rounded-xl px-4 py-3 text-xs font-mono text-slate-600 dark:text-slate-400 focus:ring-2 focus:ring-primary"
                                />
                                <button className="px-4 bg-slate-100 dark:bg-surface-dark rounded-xl text-slate-500 hover:text-primary transition-colors">
                                    <Icon name="content_copy" />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <button className="w-full py-4 bg-primary text-black font-bold rounded-2xl shadow-glow hover:bg-primary-300 transition-colors">
                    Salvar Alterações
                </button>
            </main>
        </div>
    )
}
