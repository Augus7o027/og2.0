import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'

export default function CompanySettings() {
    const navigate = useNavigate()

    return (
        <div className="flex flex-col min-h-screen pb-24">
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center gap-3 mb-2">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors">
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Dados da Empresa</h1>
                </div>
            </header>

            <main className="p-4 space-y-6">
                <div className="bg-white dark:bg-card-dark rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-white/5">
                    <div className="flex flex-col items-center mb-6">
                        <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-surface-dark flex items-center justify-center text-slate-400 mb-2 border-2 border-dashed border-slate-300 dark:border-slate-700">
                            <Icon name="add_a_photo" className="text-3xl" />
                        </div>
                        <span className="text-sm text-primary font-bold">Alterar Logo</span>
                    </div>

                    <form className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Nome da Empresa</label>
                            <input
                                type="text"
                                defaultValue="OG Transportes Ltda"
                                className="w-full mt-1 bg-slate-100 dark:bg-surface-dark px-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-primary text-slate-900 dark:text-white"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">CNPJ</label>
                            <input
                                type="text"
                                defaultValue="12.345.678/0001-90"
                                className="w-full mt-1 bg-slate-100 dark:bg-surface-dark px-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-primary text-slate-900 dark:text-white"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Endereço</label>
                            <input
                                type="text"
                                defaultValue="Rod. Pres. Dutra, km 200"
                                className="w-full mt-1 bg-slate-100 dark:bg-surface-dark px-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-primary text-slate-900 dark:text-white"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Email de Contato</label>
                            <input
                                type="email"
                                defaultValue="contato@ogtransportes.com.br"
                                className="w-full mt-1 bg-slate-100 dark:bg-surface-dark px-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-primary text-slate-900 dark:text-white"
                            />
                        </div>
                    </form>
                </div>

                <button className="w-full py-4 rounded-xl bg-primary text-slate-900 font-bold shadow-lg hover:bg-primary/90 transition-colors">
                    Salvar Alterações
                </button>
            </main>
        </div>
    )
}
