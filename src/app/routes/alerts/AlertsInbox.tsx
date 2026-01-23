import { useState } from 'react'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

type AlertSeverity = 'critical' | 'warning' | 'info'

interface Alert {
    id: string
    type: 'checklist' | 'fuel' | 'expense' | 'speed'
    severity: AlertSeverity
    title: string
    description: string
    vehicle: string
    time: string
    source?: 'whatsapp' | 'system'
    isResolved?: boolean
}

const MOCK_ALERTS: Alert[] = [
    {
        id: '1',
        type: 'checklist',
        severity: 'critical',
        title: 'Checklist Atrasado',
        description: 'Veículo iniciou rota sem checklist diário.',
        vehicle: 'Caminhão Volvo FH (ABC-1234)',
        time: '2h ago',
        source: 'whatsapp',
    },
    {
        id: '2',
        type: 'fuel',
        severity: 'warning',
        title: 'Consumo Anormal',
        description: 'Consumo 15% acima da média histórica.',
        vehicle: 'Fiat Fiorino (XYZ-9876)',
        time: '4h ago',
    },
    {
        id: '3',
        type: 'expense',
        severity: 'info',
        title: 'Despesa Alta',
        description: 'Manutenção acima do esperado.',
        vehicle: 'Manutenção (MNO-5544)',
        time: 'Ontem, 14:30',
    },
    {
        id: '4',
        type: 'speed',
        severity: 'warning',
        title: 'Excesso de Velocidade',
        description: 'Velocidade registrada acima do limite permitido.',
        vehicle: 'Scania R450 (XYZ-9876)',
        time: 'Ontem',
        isResolved: true,
    },
]

const SEVERITY_CONFIG = {
    critical: {
        iconBg: 'bg-danger/10 dark:bg-danger/20',
        iconColor: 'text-danger',
        badgeBg: 'bg-danger/20',
        badgeText: 'text-danger',
        borderColor: 'border-danger',
        label: 'Crítico',
    },
    warning: {
        iconBg: 'bg-primary/10 dark:bg-primary/20',
        iconColor: 'text-primary',
        badgeBg: 'bg-primary/20',
        badgeText: 'text-primary',
        borderColor: 'border-primary',
        label: 'Atenção',
    },
    info: {
        iconBg: 'bg-blue-500/10 dark:bg-blue-500/20',
        iconColor: 'text-blue-500',
        badgeBg: 'bg-blue-500/20',
        badgeText: 'text-blue-500',
        borderColor: 'border-blue-500/50',
        label: 'Info',
    },
}

const TYPE_ICONS = {
    checklist: 'assignment_late',
    fuel: 'local_gas_station',
    expense: 'payments',
    speed: 'speed',
}

const FILTER_OPTIONS = [
    { value: 'all', label: 'Todos' },
    { value: 'critical', label: 'Crítico', color: 'bg-danger' },
    { value: 'warning', label: 'Atenção', color: 'bg-primary' },
    { value: 'info', label: 'Info', color: 'bg-blue-500' },
]

export default function AlertsInbox() {
    const [activeFilter, setActiveFilter] = useState('all')

    const filteredAlerts = MOCK_ALERTS.filter((alert) => {
        if (activeFilter === 'all') return true
        return alert.severity === activeFilter
    })

    const newCount = MOCK_ALERTS.filter((a) => !a.isResolved).length
    const criticalCount = MOCK_ALERTS.filter((a) => a.severity === 'critical').length
    const warningCount = MOCK_ALERTS.filter((a) => a.severity === 'warning').length

    return (
        <div className="flex flex-col min-h-full">
            {/* Header */}
            <header className="sticky top-0 z-10 flex items-center justify-between bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md px-4 py-3 border-b border-gray-200 dark:border-white/5">
                <div className="flex flex-col">
                    <h2 className="text-xl font-bold leading-tight tracking-tight">Central de Alertas</h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Gerenciamento de Frota</p>
                </div>
                <div className="flex items-center justify-end gap-3">
                    <button className="flex items-center justify-center rounded-full bg-transparent p-2 text-gray-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                        <Icon name="search" />
                    </button>
                    <button className="relative flex items-center justify-center rounded-full bg-surface-dark p-2 text-primary hover:bg-opacity-80 transition-colors">
                        <Icon name="filter_list" />
                        <span className="absolute top-1.5 right-2 h-2 w-2 rounded-full bg-primary border-2 border-surface-dark" />
                    </button>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
                {/* Stats Section */}
                <section className="p-4">
                    <div className="flex gap-3">
                        {/* New */}
                        <div className="flex min-w-[100px] flex-1 flex-col justify-between rounded-xl bg-white dark:bg-card-dark p-4 shadow-sm border border-slate-100 dark:border-white/5">
                            <div className="mb-2 flex items-center justify-between">
                                <Icon name="inbox" className="text-gray-400 text-xl" />
                                <span className="flex h-2 w-2 rounded-full bg-white" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold leading-tight text-white">{newCount}</p>
                                <p className="text-xs font-medium text-gray-400">Novos</p>
                            </div>
                        </div>

                        {/* Critical */}
                        <div className="flex min-w-[100px] flex-1 flex-col justify-between rounded-xl bg-white dark:bg-card-dark p-4 shadow-sm border border-danger/20 relative overflow-hidden">
                            <div className="absolute right-0 top-0 p-2 opacity-10">
                                <Icon name="warning" className="text-danger text-[64px]" />
                            </div>
                            <div className="mb-2 flex items-center justify-between relative z-10">
                                <Icon name="error" className="text-danger text-xl" />
                            </div>
                            <div className="relative z-10">
                                <p className="text-2xl font-bold leading-tight text-white">{criticalCount}</p>
                                <p className="text-xs font-medium text-danger">Críticos</p>
                            </div>
                        </div>

                        {/* Warning */}
                        <div className="flex min-w-[100px] flex-1 flex-col justify-between rounded-xl bg-white dark:bg-card-dark p-4 shadow-sm border border-primary/20">
                            <div className="mb-2 flex items-center justify-between">
                                <Icon name="flag" className="text-primary text-xl" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold leading-tight text-white">{warningCount}</p>
                                <p className="text-xs font-medium text-primary">Atenção</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Filters */}
                <section className="flex gap-2 overflow-x-auto px-4 pb-2 no-scrollbar">
                    {FILTER_OPTIONS.map((filter) => (
                        <button
                            key={filter.value}
                            onClick={() => setActiveFilter(filter.value)}
                            className={cn(
                                'flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 transition-colors',
                                activeFilter === filter.value
                                    ? 'bg-primary shadow-lg shadow-primary/20'
                                    : 'bg-surface-dark border border-white/5 hover:bg-white/10'
                            )}
                        >
                            {filter.color && (
                                <span className={cn('h-2 w-2 rounded-full', filter.color)} />
                            )}
                            <span
                                className={cn(
                                    'text-sm font-medium',
                                    activeFilter === filter.value ? 'text-black font-semibold' : 'text-white'
                                )}
                            >
                                {filter.label}
                            </span>
                        </button>
                    ))}
                </section>

                {/* Alerts List */}
                <div className="flex flex-col gap-3 p-4">
                    <p className="px-1 text-xs font-bold uppercase tracking-wider text-gray-500">Hoje</p>

                    {filteredAlerts.filter((a) => !a.isResolved).map((alert) => {
                        const severityConfig = SEVERITY_CONFIG[alert.severity]

                        return (
                            <article
                                key={alert.id}
                                className={cn(
                                    'group relative flex flex-col gap-3 rounded-2xl bg-white dark:bg-card-dark p-4 transition-all active:scale-[0.99] border-l-4 shadow-sm hover:shadow-md border-y border-r border-y-slate-100 border-r-slate-100 dark:border-y-white/5 dark:border-r-white/5',
                                    severityConfig.borderColor
                                )}
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-start gap-3">
                                        <div
                                            className={cn(
                                                'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
                                                severityConfig.iconBg,
                                                severityConfig.iconColor
                                            )}
                                        >
                                            <Icon name={TYPE_ICONS[alert.type]} />
                                        </div>
                                        <div className="flex flex-col">
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-base font-bold text-white">{alert.title}</h3>
                                                <span
                                                    className={cn(
                                                        'flex items-center rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide',
                                                        severityConfig.badgeBg,
                                                        severityConfig.badgeText
                                                    )}
                                                >
                                                    {severityConfig.label}
                                                </span>
                                            </div>
                                            <p className="text-sm font-medium text-gray-300">{alert.vehicle}</p>
                                            {alert.description && (
                                                <p className="mt-0.5 text-xs text-gray-400">{alert.description}</p>
                                            )}
                                            <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                                <Icon name="schedule" className="text-[14px]" />
                                                <span>{alert.time}</span>
                                                {alert.source === 'whatsapp' && (
                                                    <>
                                                        <span className="mx-1">•</span>
                                                        <Icon name="chat" className="text-[14px] text-[#25D366]" />
                                                        <span className="text-[#25D366] font-medium">WhatsApp Entry</span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="mt-1 flex gap-3 pl-[52px]">
                                    <button className="flex flex-1 h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-black shadow-lg shadow-primary/10 hover:bg-primary/90">
                                        {alert.severity === 'warning' ? 'Verificar' : 'Resolver'}
                                    </button>
                                    <button className="flex h-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-4 text-sm font-medium text-white hover:bg-white/10">
                                        {alert.severity === 'warning' ? 'Ignorar' : 'Delegar'}
                                    </button>
                                </div>
                            </article>
                        )
                    })}

                    {/* Resolved alerts section */}
                    {filteredAlerts.some((a) => a.isResolved) && (
                        <>
                            <p className="mt-4 px-1 text-xs font-bold uppercase tracking-wider text-gray-500">
                                Resolvidos
                            </p>
                            {filteredAlerts
                                .filter((a) => a.isResolved)
                                .map((alert) => (
                                    <article
                                        key={alert.id}
                                        className="group relative flex flex-col gap-3 rounded-2xl bg-slate-50 dark:bg-white/5 p-4 transition-all border border-slate-200 dark:border-white/5 opacity-60"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-start gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-700/50 text-gray-400">
                                                    <Icon name={TYPE_ICONS[alert.type]} />
                                                </div>
                                                <div className="flex flex-col">
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="text-base font-bold text-gray-300 line-through">
                                                            {alert.title}
                                                        </h3>
                                                        <span className="flex items-center rounded bg-white/5 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gray-400">
                                                            Resolvido
                                                        </span>
                                                    </div>
                                                    <p className="text-sm font-medium text-gray-500">{alert.vehicle}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                        </>
                    )}
                </div>
            </main>
        </div>
    )
}
