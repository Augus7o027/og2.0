import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'

export default function NewTrip() {
    const navigate = useNavigate()

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center gap-3 mb-2">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Nova Viagem</h1>
                </div>
            </header>

            <main className="p-4 space-y-6">
                <div className="space-y-4">
                    <h2 className="text-sm font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider">Origem e Destino</h2>

                    <div className="p-4 bg-white dark:bg-card-dark rounded-xl border border-slate-100 dark:border-white/5 space-y-4 shadow-sm">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Cidade de Origem</label>
                            <div className="relative">
                                <Icon name="trip_origin" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Ex: São Paulo, SP"
                                    className="w-full pl-10 h-12 rounded-lg bg-slate-50 dark:bg-white/5 border-none dark:text-white"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Cidade de Destino</label>
                            <div className="relative">
                                <Icon name="location_on" className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                                <input
                                    type="text"
                                    placeholder="Ex: Rio de Janeiro, RJ"
                                    className="w-full pl-10 h-12 rounded-lg bg-slate-50 dark:bg-white/5 border-none dark:text-white"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Data Saída</label>
                                <input type="date" className="w-full h-12 rounded-lg bg-slate-50 dark:bg-white/5 border-none dark:text-white px-3" />
                            </div>
                            <div className="flex-1">
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Hora</label>
                                <input type="time" className="w-full h-12 rounded-lg bg-slate-50 dark:bg-white/5 border-none dark:text-white px-3" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <h2 className="text-sm font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider">Motorista e Veículo</h2>

                    <div className="p-4 bg-white dark:bg-card-dark rounded-xl border border-slate-100 dark:border-white/5 space-y-4 shadow-sm">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Selecione o Veículo</label>
                            <select className="w-full h-12 rounded-lg bg-slate-50 dark:bg-white/5 border-none dark:text-white px-3 appearance-none">
                                <option value="">Selecione...</option>
                                <option value="1">Volvo FH 540 - ABC-1234</option>
                                <option value="2">Scania R450 - XYZ-9876</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Selecione o Motorista</label>
                            <select className="w-full h-12 rounded-lg bg-slate-50 dark:bg-white/5 border-none dark:text-white px-3 appearance-none">
                                <option value="">Selecione...</option>
                                <option value="1">Carlos Silva</option>
                                <option value="2">João Souza</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <h2 className="text-sm font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider">Carga e Valores</h2>

                    <div className="p-4 bg-white dark:bg-card-dark rounded-xl border border-slate-100 dark:border-white/5 space-y-4 shadow-sm">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tipo de Carga</label>
                            <input
                                type="text"
                                placeholder="Ex: Grãos, Eletrônicos..."
                                className="w-full h-12 rounded-lg bg-slate-50 dark:bg-white/5 border-none dark:text-white px-4"
                            />
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Peso (Ton)</label>
                                <input type="number" placeholder="0.00" className="w-full h-12 rounded-lg bg-slate-50 dark:bg-white/5 border-none dark:text-white px-4" />
                            </div>
                            <div className="flex-1">
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Valor Frete</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">R$</span>
                                    <input type="number" placeholder="0,00" className="w-full pl-10 h-12 rounded-lg bg-slate-50 dark:bg-white/5 border-none dark:text-white" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-4 pb-12">
                    <button className="w-full h-14 bg-primary text-slate-900 font-bold rounded-xl shadow-lg hover:shadow-primary/25 active:scale-[0.98] transition-all text-lg">
                        Criar Viagem
                    </button>
                </div>
            </main>
        </div>
    )
}
