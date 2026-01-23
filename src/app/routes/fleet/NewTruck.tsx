import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'

export default function NewTruck() {
    const navigate = useNavigate()

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-8">
            {/* Header with Background Image Effect */}
            <header className="relative h-56 bg-slate-900 rounded-b-[2.5rem] overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-900" />

                {/* Navigation Bar */}
                <div className="absolute top-0 left-0 right-0 pt-12 px-4 flex justify-between items-center z-10">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    >
                        <Icon name="arrow_back" />
                    </button>
                    <span className="text-white/80 text-sm font-medium tracking-wide uppercase">Frota</span>
                    <div className="w-10 h-10" />
                </div>

                {/* Title */}
                <div className="absolute bottom-8 left-6 right-6 z-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-primary rounded-lg text-slate-900">
                            <Icon name="local_shipping" className="text-xl" />
                        </div>
                        <span className="text-primary font-bold tracking-wider text-xs uppercase">Novo Veículo</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white leading-tight">Adicionar Caminhão</h1>
                </div>
            </header>

            <main className="flex-1 px-5 -mt-8 relative z-20 space-y-6">
                <form className="space-y-8">
                    {/* Vehicle Data Section */}
                    <section className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-white/5">
                        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Icon name="info" className="text-primary" />
                            Dados do Veículo
                        </h2>

                        <div className="space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Placa</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all uppercase placeholder:normal-case"
                                        placeholder="Ex: ABC-1234"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Modelo</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all"
                                        placeholder="Ex: Volvo FH"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Tipo</label>
                                <select className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all appearance-none cursor-pointer">
                                    <option value="" disabled selected>Selecione o tipo</option>
                                    <option value="toco">Toco (Semi-Pesado)</option>
                                    <option value="truck">Truck (Pesado)</option>
                                    <option value="bitrem">Bitrem</option>
                                    <option value="carreta">Carreta</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Capacidade (Kg)</label>
                                    <input
                                        type="number"
                                        className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all"
                                        placeholder="0"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Capacidade (m³)</label>
                                    <input
                                        type="number"
                                        className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all"
                                        placeholder="0"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Maintenance Section */}
                    <section className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-white/5">
                        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Icon name="build" className="text-primary" />
                            Manutenção
                        </h2>

                        <div className="space-y-5">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Próxima Revisão</label>
                                <input
                                    type="date"
                                    className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Observações</label>
                                <textarea
                                    className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all min-h-[100px] resize-none"
                                    placeholder="Informações adicionais..."
                                />
                            </div>
                        </div>
                    </section>

                    {/* Submit Button */}
                    <div className="pt-4">
                        <button className="w-full bg-primary hover:bg-primary/90 text-slate-900 font-black text-lg py-4 rounded-2xl shadow-lg shadow-primary/25 transform active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                            <Icon name="save" className="text-xl" />
                            SALVAR CAMINHÃO
                        </button>
                    </div>

                    <div className="h-4"></div>
                </form>
            </main>
        </div>
    )
}
