import { Link, useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useAuthStore } from '@/stores/auth.store'
import { cn, formatCurrencyCompact } from '@/lib/utils'

// Mock data for Super Admin
const MOCK_PLATFORM_STATS = {
    totalCompanies: 12,
    totalDrivers: 156,
    totalMessages: 8540,
    apiHealth: 99.9,
    activeSubscriptionValue: 45900,
}

const MOCK_RECENT_ONBOARDING = [
    {
        id: '1',
        company: 'Transportadora Silva e Filhos',
        plan: 'Enterprise',
        status: 'pending_docs',
        date: 'Hoje, 10:00',
    },
    {
        id: '2',
        company: 'Logística Brasil Sul',
        plan: 'Pro',
        status: 'active',
        date: 'Ontem, 16:30',
    },
    {
        id: '3',
        company: 'TransNorte Cargas',
        plan: 'Starter',
        status: 'trial',
        date: '23/10, 09:15',
    },
]

export default function SuperAdminDashboard() {
    const navigate = useNavigate()
    const { user } = useAuthStore()
    const initials = user?.name?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'SA'

    return (
        <div className="min-h-screen pb-24">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-slate-200 dark:border-white/5">
                <div className="flex flex-col">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Admin Console</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Visão Geral da Plataforma</p>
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
                        className="w-8 h-8 rounded-full border border-violet-600 bg-violet-600/10 flex items-center justify-center text-violet-600 font-bold text-xs ring-2 ring-transparent active:scale-95 transition-transform"
                    >
                        {initials}
                    </button>
                </div>
            </header>

            <main className="p-6 space-y-6">
                {/* Platform Overview */}
                <section className="grid grid-cols-2 gap-4">
                    <Link to="/dashboard/admin/tenants" className="bg-white dark:bg-card-dark p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-white/5 hover:border-primary/50 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="p-2 bg-blue-100 dark:bg-blue-500/20 rounded-lg text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                                <Icon name="business" />
                            </div>
                            <span className="text-xs font-bold uppercase text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300">Empresas</span>
                        </div>
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">
                            {MOCK_PLATFORM_STATS.totalCompanies}
                        </p>
                        <p className="text-xs text-emerald-500 font-medium">+2 esta semana</p>
                    </Link>

                    <div className="bg-white dark:bg-card-dark p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-white/5">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="p-2 bg-emerald-100 dark:bg-emerald-500/20 rounded-lg text-emerald-600 dark:text-emerald-400">
                                <Icon name="check_circle" />
                            </div>
                            <span className="text-xs font-bold uppercase text-slate-500">API Status</span>
                        </div>
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">
                            {MOCK_PLATFORM_STATS.apiHealth}%
                        </p>
                        <p className="text-xs text-emerald-500 font-medium">Operacional</p>
                    </div>

                    <div className="col-span-2 bg-gradient-to-br from-violet-600 to-indigo-700 p-5 rounded-2xl shadow-lg shadow-violet-600/20 text-white">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-white/80 text-xs font-medium uppercase tracking-wider mb-1">ARR (Recorrente)</p>
                                <h3 className="text-3xl font-bold">
                                    {formatCurrencyCompact(MOCK_PLATFORM_STATS.activeSubscriptionValue)}
                                </h3>
                            </div>
                            <div className="p-2 bg-white/10 rounded-xl backdrop-blur-sm">
                                <Icon name="payments" className="text-white" />
                            </div>
                        </div>
                        <div className="w-full bg-black/20 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-white h-full w-[70%]" />
                        </div>
                        <p className="text-[10px] text-white/60 mt-2 text-right">Meta: R$ 60k</p>
                    </div>
                </section>

                {/* Recent Onboardings */}
                <section>
                    <h2 className="font-bold text-lg mb-3 text-slate-900 dark:text-white">Onboardings Recentes</h2>
                    <div className="space-y-3">
                        {MOCK_RECENT_ONBOARDING.map((item) => (
                            <div key={item.id} className="bg-white dark:bg-card-dark p-4 rounded-xl shadow-sm border border-slate-100 dark:border-white/5 flex items-center justify-between">
                                <div>
                                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{item.company}</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-xs text-slate-500">{item.plan}</span>
                                        <span className="text-[10px] text-slate-400">• {item.date}</span>
                                    </div>
                                </div>
                                <div>
                                    <span className={cn(
                                        "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                                        item.status === 'active' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400" :
                                            item.status === 'pending_docs' ? "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400" :
                                                "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                                    )}>
                                        {item.status === 'active' ? 'Ativo' : item.status === 'pending_docs' ? 'Pendente' : 'Trial'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    )
}
