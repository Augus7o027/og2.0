import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useAuthStore } from '@/stores/auth.store'
import { cn, formatCurrencyCompact } from '@/lib/utils'

// Mock data
const MOCK_KPI = {
    revenue: 918000,
    revenueChange: 12,
    expenses: 609600,
    expensesChange: 5.2,
    margin: 33.6,
    marginValue: 308400,
    activeFleet: 48,
    totalFleet: 50,
}

const MOCK_ALERTS = [
    {
        id: '1',
        type: 'checklist',
        icon: 'assignment_late',
        iconBg: 'bg-rose-100 dark:bg-rose-900/30',
        iconColor: 'text-rose-600 dark:text-rose-400',
        title: 'Checklist Pendente',
        description: 'Veículo ABC-1234 iniciou rota sem checklist diário.',
        time: 'Há 2h',
    },
    {
        id: '2',
        type: 'fuel',
        icon: 'local_gas_station',
        iconBg: 'bg-amber-100 dark:bg-amber-900/30',
        iconColor: 'text-amber-600 dark:text-amber-400',
        title: 'Consumo Elevado',
        description: 'XYZ-5678 com média de 1.8km/L (25% acima da meta).',
        time: 'Agora',
    },
]

const MOCK_RANKING = [
    {
        id: '1',
        position: 1,
        model: 'Volvo FH 540',
        plate: 'ABC-1234',
        revenue: 245000,
        profit: 97000,
        productivity: 13.24,
    },
    {
        id: '2',
        position: 2,
        model: 'Mercedes Actros',
        plate: 'XYZ-5678',
        revenue: 198000,
        profit: 68400,
        productivity: 12.22,
    },
]

const PERIOD_OPTIONS = ['Este Mês', 'Últimos 30d', 'Personalizado']

export default function ManagerDashboard() {
    const navigate = useNavigate()
    const { user } = useAuthStore()
    const [period, setPeriod] = useState(0)

    const initials = user?.name?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'GG'
    const fleetPercent = (MOCK_KPI.activeFleet / MOCK_KPI.totalFleet) * 100

    return (
        <div className="min-h-screen pb-24">
            {/* Status bar spacer */}
            <div className="h-11 w-full bg-background-light dark:bg-background-dark sticky top-0 z-50" />

            {/* Header */}
            <header className="px-5 pb-4 pt-2 sticky top-11 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl z-40">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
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
                            {initials}
                        </button>
                    </div>
                </div>

                {/* Period Selector */}
                <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-1 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    {PERIOD_OPTIONS.map((option, index) => (
                        <button
                            key={option}
                            onClick={() => setPeriod(index)}
                            className={cn(
                                'flex-1 py-1.5 px-3 rounded-lg text-sm font-medium transition-colors',
                                period === index
                                    ? 'bg-primary text-slate-900 shadow-sm'
                                    : 'text-slate-500 dark:text-slate-400'
                            )}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </header>

            <main className="px-5 space-y-6 mt-2">
                {/* KPI Cards */}
                <section className="grid grid-cols-2 gap-3">
                    {/* Revenue */}
                    <div className="bg-white dark:bg-card-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mb-1">
                            Receita Total
                        </p>
                        <h3 className="text-xl font-bold">{formatCurrencyCompact(MOCK_KPI.revenue)}</h3>
                        <div className="flex items-center mt-2 text-emerald-500 text-xs font-medium">
                            <Icon name="trending_up" className="text-sm mr-0.5" />
                            {MOCK_KPI.revenueChange}% vs mês ant.
                        </div>
                    </div>

                    {/* Expenses */}
                    <div className="bg-white dark:bg-card-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mb-1">
                            Despesa Total
                        </p>
                        <h3 className="text-xl font-bold">{formatCurrencyCompact(MOCK_KPI.expenses)}</h3>
                        <div className="flex items-center mt-2 text-rose-500 text-xs font-medium">
                            <Icon name="trending_up" className="text-sm mr-0.5" />
                            {MOCK_KPI.expensesChange}% vs mês ant.
                        </div>
                    </div>

                    {/* Margin */}
                    <div className="bg-white dark:bg-card-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mb-1">
                            Margem Líquida
                        </p>
                        <h3 className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                            {MOCK_KPI.margin}%
                        </h3>
                        <p className="text-[10px] mt-2 text-slate-400 dark:text-slate-500">
                            {formatCurrencyCompact(MOCK_KPI.marginValue)},00
                        </p>
                    </div>

                    {/* Fleet */}
                    <div className="bg-primary/10 dark:bg-primary/5 p-4 rounded-2xl shadow-sm border border-primary/20 dark:border-primary/10">
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-600 dark:text-primary/70 mb-1">
                            Frota Ativa
                        </p>
                        <div className="flex items-baseline space-x-1">
                            <h3 className="text-2xl font-black text-slate-900 dark:text-primary">
                                {MOCK_KPI.activeFleet}
                            </h3>
                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                / {MOCK_KPI.totalFleet}
                            </span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-3 overflow-hidden">
                            <div className="bg-primary h-full" style={{ width: `${fleetPercent}%` }} />
                        </div>
                    </div>
                </section>

                {/* Cash Flow Chart */}
                <section className="bg-white dark:bg-card-dark p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="font-bold text-base">Fluxo de Caixa</h2>
                        <div className="flex space-x-3">
                            <div className="flex items-center text-[10px] font-medium text-slate-500">
                                <span className="w-2 h-2 rounded-full bg-blue-500 mr-1" /> Receita
                            </div>
                            <div className="flex items-center text-[10px] font-medium text-slate-500">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 mr-1" /> Margem
                            </div>
                        </div>
                    </div>
                    <div className="relative h-40 w-full">
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 400 150">
                            {/* Grid lines */}
                            <line className="text-slate-100 dark:text-slate-700" stroke="currentColor" strokeDasharray="4" x1="0" x2="400" y1="0" y2="0" />
                            <line className="text-slate-100 dark:text-slate-700" stroke="currentColor" strokeDasharray="4" x1="0" x2="400" y1="50" y2="50" />
                            <line className="text-slate-100 dark:text-slate-700" stroke="currentColor" strokeDasharray="4" x1="0" x2="400" y1="100" y2="100" />
                            <line className="text-slate-100 dark:text-slate-700" stroke="currentColor" strokeDasharray="4" x1="0" x2="400" y1="150" y2="150" />

                            {/* Revenue line */}
                            <path
                                d="M 0,120 Q 50,110 100,80 T 200,60 T 300,40 T 400,50"
                                fill="none"
                                stroke="#3B82F6"
                                strokeLinecap="round"
                                strokeWidth="3"
                            />

                            {/* Margin line */}
                            <path
                                d="M 0,140 Q 50,135 100,120 T 200,115 T 300,110 T 400,115"
                                fill="none"
                                stroke="#10B981"
                                strokeLinecap="round"
                                strokeWidth="3"
                            />

                            {/* Gradient fill */}
                            <path
                                d="M 0,120 Q 50,110 100,80 T 200,60 T 300,40 T 400,50 V 150 H 0 Z"
                                fill="url(#grad1)"
                                opacity="0.1"
                            />

                            <defs>
                                <linearGradient id="grad1" x1="0%" x2="0%" y1="0%" y2="100%">
                                    <stop offset="0%" style={{ stopColor: '#3B82F6', stopOpacity: 1 }} />
                                    <stop offset="100%" style={{ stopColor: '#3B82F6', stopOpacity: 0 }} />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-medium">
                            <span>Set</span>
                            <span>Out</span>
                            <span>Nov</span>
                            <span className="text-slate-900 dark:text-slate-100">Dez</span>
                        </div>
                    </div>
                </section>

                {/* Urgent Alerts */}
                <section>
                    <div className="flex justify-between items-center mb-3">
                        <h2 className="font-bold text-lg">Alertas Urgentes</h2>
                        <Link to="/alerts" className="text-sm font-semibold text-primary">
                            Ver todos
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {MOCK_ALERTS.map((alert) => (
                            <div
                                key={alert.id}
                                className="bg-white dark:bg-card-dark p-4 rounded-2xl flex items-start space-x-3 shadow-sm border border-slate-100 dark:border-slate-700"
                            >
                                <div className={cn('p-2 rounded-xl', alert.iconBg)}>
                                    <Icon name={alert.icon} className={alert.iconColor} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-bold text-sm">{alert.title}</h4>
                                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500">
                                            {alert.time}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                        {alert.description}
                                    </p>
                                    {alert.type === 'checklist' ? (
                                        <button className="mt-3 text-xs font-bold py-2 px-4 rounded-lg bg-slate-100 dark:bg-slate-700 w-full">
                                            Cobrar Motorista
                                        </button>
                                    ) : (
                                        <div className="flex space-x-2 mt-3">
                                            <button className="flex-1 text-xs font-bold py-2 px-2 rounded-lg bg-slate-100 dark:bg-slate-700">
                                                Analisar
                                            </button>
                                            <button className="flex-1 text-xs font-bold py-2 px-2 rounded-lg bg-primary text-slate-900">
                                                Alertar
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Monthly Ranking */}
                <section>
                    <h2 className="font-bold text-lg mb-3">Ranking Mensal</h2>
                    <div className="flex overflow-x-auto space-x-4 pb-4 no-scrollbar">
                        {MOCK_RANKING.map((vehicle) => (
                            <div
                                key={vehicle.id}
                                className="flex-shrink-0 w-64 bg-white dark:bg-card-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700"
                            >
                                <div className="flex justify-between items-center mb-3">
                                    <span
                                        className={cn(
                                            'text-[10px] font-black px-2 py-0.5 rounded',
                                            vehicle.position === 1
                                                ? 'bg-primary text-slate-900'
                                                : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                                        )}
                                    >
                                        {vehicle.position}º LUGAR
                                    </span>
                                    <Icon name="more_horiz" className="text-slate-300" />
                                </div>
                                <h4 className="font-bold">{vehicle.model}</h4>
                                <p className="text-xs text-slate-500 mb-4">{vehicle.plate}</p>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-slate-500">Receita</span>
                                        <span className="font-bold text-slate-900 dark:text-slate-100">
                                            {formatCurrencyCompact(vehicle.revenue)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span className="text-slate-500">Lucro</span>
                                        <span className="font-bold text-emerald-600">
                                            {formatCurrencyCompact(vehicle.profit)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-xs border-t border-slate-50 dark:border-slate-700 pt-2">
                                        <span className="text-slate-500">Produtividade</span>
                                        <span className="font-bold text-primary">
                                            R$ {vehicle.productivity.toFixed(2)}/km
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    )
}
