import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useAuthStore } from '@/stores/auth.store'
import { cn } from '@/lib/utils'

// Mock data for driver dashboard
const MOCK_STATS = {
    monthlyEarnings: 4250,
    avgKmPerLiter: 11.95,
    targetKmPerLiter: 12.5,
}

const MOCK_TASKS = [
    {
        id: '1',
        title: 'Checklist Pré-Viagem',
        subtitle: 'Veículo: ABC-1234 (Volvo FH 540)',
        isPrimary: true,
        action: 'Iniciar',
    },
    {
        id: '2',
        title: 'Conferência de Carga',
        subtitle: 'Nota Fiscal: 44521',
        isPrimary: false,
        action: 'Abrir',
    },
    {
        id: '3',
        title: 'Relatório de Manutenção',
        subtitle: 'Troca de óleo prevista para 500km',
        isPrimary: false,
        action: 'view',
    },
]

const MOCK_CURRENT_TRIP = {
    origin: 'São Paulo',
    destination: 'Curitiba',
    remainingKm: 142,
    eta: '14:45',
}

export default function DriverDashboard() {
    const navigate = useNavigate()
    const { user } = useAuthStore()
    const firstName = user?.name?.split(' ')[0] || 'Motorista'

    const today = new Date()
    const dateOptions: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }
    const formattedDate = today.toLocaleDateString('pt-BR', dateOptions)

    return (
        <div className="min-h-screen pb-32">
            {/* Standard Header */}
            <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center gap-2">
                    <span className="text-slate-900 dark:text-white font-bold tracking-wider text-xl">OG 2.0</span>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => navigate('/alerts')}
                        className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors"
                    >
                        <Icon name="notifications" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900" />
                    </button>
                    <button
                        onClick={() => navigate('/settings')}
                        className="w-8 h-8 rounded-full border border-primary bg-primary/10 flex items-center justify-center text-primary font-bold text-xs ring-2 ring-transparent active:scale-95 transition-transform"
                    >
                        {user?.name?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'GG'}
                    </button>
                </div>
            </header>

            <main className="px-6 pt-6 max-w-md mx-auto">
                {/* Welcome Section */}
                <section className="mb-8">
                    <h1 className="text-2xl font-bold">Olá, {firstName}! 👋</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 capitalize">{formattedDate}</p>
                </section>

                {/* Stats Grid */}
                <section className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-white dark:bg-card-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 mb-1">
                            Lançamentos / Mês
                        </p>
                        <p className="text-xl font-bold text-success">
                            R$ {MOCK_STATS.monthlyEarnings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                        <div className="mt-2 flex items-center text-[10px] text-slate-400">
                            <Icon name="trending_up" className="text-xs mr-1 text-success" />
                            <span>12% que mês anterior</span>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-card-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 mb-1">
                            Média Km/L
                        </p>
                        <p className="text-xl font-bold text-primary">{MOCK_STATS.avgKmPerLiter}</p>
                        <div className="mt-2 flex items-center text-[10px] text-slate-400">
                            <Icon name="local_gas_station" className="text-xs mr-1" />
                            <span>Meta: {MOCK_STATS.targetKmPerLiter} km/l</span>
                        </div>
                    </div>
                </section>

                {/* Pending Tasks */}
                <section className="mb-8">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="font-bold text-lg">Minhas Tarefas Pendentes</h2>
                        <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">
                            {MOCK_TASKS.length} Ativas
                        </span>
                    </div>

                    <div className="space-y-3">
                        {MOCK_TASKS.map((task) => (
                            <div
                                key={task.id}
                                className={cn(
                                    'flex items-center p-4 bg-white dark:bg-card-dark rounded-xl shadow-sm border-l-4',
                                    task.isPrimary
                                        ? 'border-primary'
                                        : 'border-slate-300 dark:border-slate-700'
                                )}
                            >
                                <div className="flex-1">
                                    <h3 className="font-semibold text-sm">{task.title}</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                        {task.subtitle}
                                    </p>
                                </div>
                                {task.action === 'view' ? (
                                    <Icon name="chevron_right" className="text-slate-300" />
                                ) : (
                                    <button className="bg-primary text-black text-xs font-bold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
                                        {task.action}
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Current Trip Card */}
                <section className="bg-black text-white p-5 rounded-3xl relative overflow-hidden mb-8">
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                                    Viagem em curso
                                </p>
                                <h3 className="text-lg font-bold">
                                    {MOCK_CURRENT_TRIP.origin} → {MOCK_CURRENT_TRIP.destination}
                                </h3>
                            </div>
                            <Icon name="local_shipping" className="text-primary" />
                        </div>
                        <div className="flex gap-8">
                            <div>
                                <p className="text-[10px] text-slate-400">Restante</p>
                                <p className="text-sm font-bold">{MOCK_CURRENT_TRIP.remainingKm} km</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-400">ETA</p>
                                <p className="text-sm font-bold">{MOCK_CURRENT_TRIP.eta}</p>
                            </div>
                        </div>
                    </div>
                    {/* Decorative circle */}
                    <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-primary/10 rounded-full" />
                </section>
            </main>

            {/* FAB */}
            <div className="fixed bottom-24 right-6 z-50">
                <button className="bg-primary text-black font-bold flex items-center gap-2 px-5 py-4 rounded-full shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                    <Icon name="add_shopping_cart" />
                    <span className="text-sm">Registrar Nova Despesa</span>
                </button>
            </div>
        </div>
    )
}
