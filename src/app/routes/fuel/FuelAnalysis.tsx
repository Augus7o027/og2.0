import { Fuel, TrendingUp, TrendingDown, AlertTriangle, User } from 'lucide-react'

// Mock data for fuel analysis
const MOCK_FUEL_STATS = {
    avgConsumption: 2.8,
    avgConsumptionChange: 5,
    totalLiters: 12450,
    totalSpent: 87150,
    bestDriver: { name: 'Ricardo Silva', avg: 3.2 },
    worstDriver: { name: 'Jefferson Santos', avg: 2.1 },
}

const MOCK_DRIVER_RANKING = [
    { id: '1', name: 'Ricardo Silva', plate: 'ABC-1234', avg: 3.2, status: 'good' },
    { id: '2', name: 'Carlos Oliveira', plate: 'XYZ-5678', avg: 2.9, status: 'good' },
    { id: '3', name: 'Marcos Silva', plate: 'DEF-9012', avg: 2.6, status: 'average' },
    { id: '4', name: 'Jefferson Santos', plate: 'GHI-3456', avg: 2.1, status: 'bad' },
]

const MOCK_RECENT_FUELING = [
    {
        id: '1',
        driver: 'Ricardo Silva',
        plate: 'ABC-1234',
        liters: 450,
        total: 3150,
        station: 'Posto São José',
        date: 'Hoje, 14:32',
        kmLiter: 3.1,
    },
    {
        id: '2',
        driver: 'Carlos Oliveira',
        plate: 'XYZ-5678',
        liters: 380,
        total: 2660,
        station: 'Posto Ipiranga',
        date: 'Ontem, 11:20',
        kmLiter: 2.9,
    },
]

const MOCK_ALERTS = [
    {
        id: '1',
        driver: 'Jefferson Santos',
        plate: 'GHI-3456',
        message: 'Consumo 25% abaixo da média esperada',
        severity: 'warning' as const,
    },
]

function formatCurrency(value: number): string {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 0,
    }).format(value)
}

import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'

import { useAuthStore } from '@/stores/auth.store'

export default function FuelAnalysis() {
    const navigate = useNavigate()
    const { user } = useAuthStore()
    const initials = user?.name?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'MO'

    return (
        <div className="flex flex-col min-h-screen pb-24">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3 mb-2">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors">
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Combustível</h1>
                </div>

                <div className="flex items-center gap-2 mb-2">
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
            </header>

            <main className="px-5 space-y-6 mt-4">
                {/* Overview Cards */}
                <section className="grid grid-cols-2 gap-3">
                    {/* Average Consumption */}
                    <div className="card p-4 col-span-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <Fuel className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                                        Média da Frota
                                    </p>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                        {MOCK_FUEL_STATS.avgConsumption} km/L
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center text-success text-sm font-medium">
                                <TrendingUp className="w-4 h-4 mr-1" />
                                +{MOCK_FUEL_STATS.avgConsumptionChange}%
                            </div>
                        </div>
                    </div>

                    {/* Total Liters */}
                    <div className="card p-4">
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mb-1">
                            Litros Abastecidos
                        </p>
                        <p className="text-xl font-bold text-slate-900 dark:text-white">
                            {MOCK_FUEL_STATS.totalLiters.toLocaleString()}L
                        </p>
                        <p className="text-xs text-slate-500 mt-1">Este mês</p>
                    </div>

                    {/* Total Spent */}
                    <div className="card p-4">
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mb-1">
                            Gasto com Diesel
                        </p>
                        <p className="text-xl font-bold text-danger">
                            {formatCurrency(MOCK_FUEL_STATS.totalSpent)}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">Este mês</p>
                    </div>
                </section>

                {/* Alerts */}
                {MOCK_ALERTS.length > 0 && (
                    <section>
                        <h2 className="font-bold text-lg mb-3 text-slate-900 dark:text-white">
                            Alertas de Consumo
                        </h2>
                        <div className="space-y-3">
                            {MOCK_ALERTS.map((alert) => (
                                <div key={alert.id} className="card p-4 border-warning/30 bg-warning/5">
                                    <div className="flex items-start gap-3">
                                        <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
                                        <div>
                                            <p className="font-semibold text-sm text-slate-900 dark:text-white">
                                                {alert.driver} ({alert.plate})
                                            </p>
                                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                                                {alert.message}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Driver Ranking */}
                <section>
                    <h2 className="font-bold text-lg mb-3 text-slate-900 dark:text-white">
                        Ranking de Eficiência
                    </h2>
                    <div className="space-y-3">
                        {MOCK_DRIVER_RANKING.map((driver, index) => (
                            <div key={driver.id} className="card p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${index === 0
                                            ? 'bg-primary text-slate-900'
                                            : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                                            }`}
                                    >
                                        {index + 1}
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                                        <User className="w-5 h-5 text-slate-500" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm text-slate-900 dark:text-white">
                                            {driver.name}
                                        </p>
                                        <p className="text-xs text-slate-500">{driver.plate}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p
                                        className={`text-lg font-bold ${driver.status === 'good'
                                            ? 'text-success'
                                            : driver.status === 'bad'
                                                ? 'text-danger'
                                                : 'text-warning'
                                            }`}
                                    >
                                        {driver.avg} km/L
                                    </p>
                                    <div className="flex items-center justify-end gap-1">
                                        {driver.status === 'good' ? (
                                            <TrendingUp className="w-3 h-3 text-success" />
                                        ) : (
                                            <TrendingDown className="w-3 h-3 text-danger" />
                                        )}
                                        <span
                                            className={`text-[10px] font-medium ${driver.status === 'good'
                                                ? 'text-success'
                                                : driver.status === 'bad'
                                                    ? 'text-danger'
                                                    : 'text-warning'
                                                }`}
                                        >
                                            {driver.status === 'good' ? 'Acima da meta' : driver.status === 'bad' ? 'Abaixo da meta' : 'Na média'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Recent Fueling */}
                <section>
                    <h2 className="font-bold text-lg mb-3 text-slate-900 dark:text-white">
                        Abastecimentos Recentes
                    </h2>
                    <div className="space-y-3">
                        {MOCK_RECENT_FUELING.map((record) => (
                            <div key={record.id} className="card p-4 space-y-3">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-semibold text-sm text-slate-900 dark:text-white">
                                            {record.driver}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {record.plate} • {record.station}
                                        </p>
                                    </div>
                                    <span className="text-[10px] text-slate-400">{record.date}</span>
                                </div>
                                <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-slate-700">
                                    <div className="flex gap-4">
                                        <div>
                                            <p className="text-xs text-slate-500">Litros</p>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">
                                                {record.liters}L
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500">Média</p>
                                            <p className="text-sm font-bold text-success">{record.kmLiter} km/L</p>
                                        </div>
                                    </div>
                                    <p className="text-lg font-bold text-danger">{formatCurrency(record.total)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    )
}
