import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn, formatCurrency } from '@/lib/utils'

export default function TripReport() {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white pb-20">
            <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
                <div className="flex items-center justify-between p-4 h-16">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center justify-center text-slate-800 dark:text-white p-2 -ml-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    >
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-lg font-bold flex-1 text-center">Relatório de Custos</h1>
                    <div className="flex items-center justify-end w-10">
                        <button className="flex items-center justify-center text-slate-800 dark:text-white p-2 -mr-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                            <Icon name="share" />
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-1 w-full max-w-md mx-auto px-4 pt-4 flex flex-col gap-5 overflow-y-auto pb-24">
                {/* Search */}
                <div className="relative w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Icon name="search" className="text-gray-400 dark:text-gray-500" />
                    </div>
                    <input
                        type="text"
                        defaultValue="#TRIP-2024-89"
                        placeholder="Buscar viagem (ID, Rota)..."
                        className="block w-full pl-10 pr-10 py-3 border-none rounded-xl leading-5 bg-white dark:bg-surface-dark text-slate-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-surface-dark transition-all shadow-sm"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                        <button className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400">
                            <Icon name="tune" className="text-sm" />
                        </button>
                    </div>
                </div>

                {/* Trip Summary Card */}
                <div className="bg-white dark:bg-surface-dark rounded-xl p-5 shadow-sm border-l-4 border-primary">
                    <div className="flex justify-between items-start mb-3">
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">ID da Viagem</span>
                            <span className="text-xl font-bold text-slate-900 dark:text-white">#TRIP-2024-89</span>
                        </div>
                        <span className="px-2 py-1 rounded-md bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold border border-green-200 dark:border-green-900/50">
                            Finalizada
                        </span>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-base font-medium text-gray-500 dark:text-gray-300">São Paulo, SP</span>
                        <Icon name="arrow_forward" className="text-gray-400 text-sm" />
                        <span className="text-base font-medium text-slate-800 dark:text-white">Curitiba, PR</span>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-4">
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-full overflow-hidden bg-gray-200 shrink-0 border-2 border-white dark:border-gray-600">
                                <img
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1ZJRZdA0qxXjgoE9BmqiiMi8Ox6eZA8xCwpcD5zI_cPOtLglbNK8wdeCFAaKIiDbfzqX6CS45WW7wV35JHNnzALi4TLBbFcNstJ3R-W6GmV_5H8XhpOtsmmJ9l4i2s9FfBXWSIENte3o5vg-650OnFZETgIEr-dbm8CtMB5Ss43rzlrv-ufov4n--_4o7UhzRb7EbbNqxdII5fQEMyP2NzAlx5aFOLXV3rbzity2woF-4xIuPPj3nk2bp3L_7cGVdXJ6NElJltQg"
                                    alt="Avatar"
                                    className="size-full object-cover"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-slate-900 dark:text-white">Carlos Silva</span>
                                <span className="text-xs text-gray-500">Scania R450 • ABC-1234</span>
                            </div>
                        </div>
                        <button className="text-primary hover:text-white transition-colors">
                            <Icon name="info" />
                        </button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white dark:bg-surface-dark p-3 rounded-xl shadow-sm flex flex-col justify-center items-center text-center gap-1 border border-transparent hover:border-gray-700 transition-colors">
                        <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wide">Frete</span>
                        <span className="text-sm font-bold text-slate-800 dark:text-white">R$ 5.800</span>
                    </div>
                    <div className="bg-white dark:bg-surface-dark p-3 rounded-xl shadow-sm flex flex-col justify-center items-center text-center gap-1 border border-transparent hover:border-red-900/30 transition-colors relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-1 opacity-10">
                            <Icon name="trending_down" className="text-red-500" />
                        </div>
                        <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wide">Despesas</span>
                        <span className="text-sm font-bold text-red-500 dark:text-red-400">- R$ 2.150</span>
                    </div>
                    <div className="bg-green-50 dark:bg-[#1a2e1a] p-3 rounded-xl shadow-sm flex flex-col justify-center items-center text-center gap-1 border border-green-200 dark:border-green-900 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-1 opacity-20">
                            <Icon name="trending_up" className="text-green-500" />
                        </div>
                        <span className="text-[10px] text-green-700 dark:text-green-400 uppercase font-bold tracking-wide">Lucro</span>
                        <span className="text-sm font-extrabold text-green-700 dark:text-green-400">R$ 3.650</span>
                    </div>
                </div>

                {/* Cost Composition Chart */}
                <div className="bg-white dark:bg-surface-dark rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-slate-800 dark:text-white mb-4 text-sm">Composição dos Custos</h3>
                    <div className="flex items-center gap-6 justify-between">
                        <div
                            className="relative size-32 rounded-full shrink-0"
                            style={{
                                background: 'conic-gradient(#f4f425 0% 60%, #ef4444 60% 85%, #3b82f6 85% 100%)'
                            }}
                        >
                            <div className="absolute inset-0 m-auto size-20 bg-white dark:bg-surface-dark rounded-full flex items-center justify-center flex-col">
                                <span className="text-[10px] text-gray-500">Total</span>
                                <span className="text-xs font-bold dark:text-white">2.1k</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-3 flex-1 min-w-0">
                            {[
                                { label: 'Combustível', color: 'bg-primary', value: '60%' },
                                { label: 'Manutenção', color: 'bg-red-500', value: '25%' },
                                { label: 'Alimentação', color: 'bg-blue-500', value: '15%' },
                            ].map((item) => (
                                <div key={item.label} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className={cn("size-3 rounded-full shrink-0", item.color)} />
                                        <span className="text-xs text-gray-600 dark:text-gray-300 truncate">{item.label}</span>
                                    </div>
                                    <span className="text-xs font-bold text-slate-900 dark:text-white">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Transactions List */}
                <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="font-bold text-slate-800 dark:text-white text-sm">Transações Recentes</h3>
                        <button className="text-xs text-primary hover:text-primary-dark">Ver todas</button>
                    </div>
                    {[
                        {
                            name: 'Posto Graal',
                            amount: -1200,
                            desc: 'Diesel S10 • 200L',
                            date: '12 Out, 14:30',
                            icon: 'local_gas_station',
                            bg: 'bg-yellow-100 dark:bg-yellow-900/20',
                            text: 'text-primary-dark dark:text-primary'
                        },
                        {
                            name: 'Oficina Central',
                            amount: -450,
                            desc: 'Troca de Óleo',
                            date: '11 Out, 09:15',
                            icon: 'build',
                            bg: 'bg-red-100 dark:bg-red-900/20',
                            text: 'text-red-600 dark:text-red-400'
                        },
                        {
                            name: 'Restaurante da Serra',
                            amount: -35.90,
                            desc: 'Almoço Motorista',
                            date: '12 Out, 12:00',
                            icon: 'restaurant',
                            bg: 'bg-blue-100 dark:bg-blue-900/20',
                            text: 'text-blue-600 dark:text-blue-400'
                        },
                        {
                            name: 'Pedágio BR-116',
                            amount: -12.50,
                            desc: 'Tarifa Básica',
                            date: '12 Out, 16:45',
                            icon: 'add_road',
                            bg: 'bg-gray-100 dark:bg-gray-800/50',
                            text: 'text-gray-600 dark:text-gray-400'
                        },
                    ].map((tx, idx) => (
                        <div key={idx} className="bg-white dark:bg-surface-dark rounded-xl p-3 shadow-sm flex items-center gap-3 active:scale-[0.99] transition-transform">
                            <div className={cn("size-10 rounded-lg flex items-center justify-center shrink-0", tx.bg, tx.text)}>
                                <Icon name={tx.icon} className="text-xl" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{tx.name}</p>
                                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                                        {tx.amount < 0 ? '- ' : ''}{formatCurrency(Math.abs(tx.amount))}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center mt-0.5">
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{tx.desc}</p>
                                    <p className="text-[10px] text-gray-400">{tx.date}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="h-8"></div>
            </main>

            <div className="fixed bottom-24 right-4 z-30">
                <button
                    onClick={() => navigate('/transactions/new')}
                    className="bg-primary hover:bg-primary-dark text-slate-900 rounded-2xl size-14 flex items-center justify-center shadow-lg hover:shadow-xl transition-all active:scale-95 group"
                >
                    <Icon name="add_card" className="text-3xl font-bold" />
                </button>
            </div>
        </div>
    )
}
