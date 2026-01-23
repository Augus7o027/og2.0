import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/auth.store'

type VehicleStatus = 'active' | 'in_trip' | 'maintenance'

interface Vehicle {
    id: string
    plate: string
    model: string
    type: string
    status: VehicleStatus
}

const MOCK_VEHICLES: Vehicle[] = [
    { id: '1', plate: 'ABC-1234', model: 'Scania R450', type: 'Caminhão', status: 'in_trip' },
    { id: '2', plate: 'XYZ-5678', model: 'Volvo FH 540', type: 'Carreta', status: 'active' },
    { id: '3', plate: 'DEF-9012', model: 'M. Benz Actros', type: 'Caminhão', status: 'maintenance' },
    { id: '4', plate: 'GHI-3456', model: 'Iveco Stralis', type: 'Carreta', status: 'active' },
    { id: '5', plate: 'JKL-7890', model: 'Scania R500', type: 'Caminhão', status: 'in_trip' },
]

const STATUS_CONFIG = {
    active: {
        label: 'Ativo',
        bgClass: 'bg-emerald-500/10',
        textClass: 'text-emerald-500',
        borderClass: 'border-emerald-500/20',
    },
    in_trip: {
        label: 'Em Viagem',
        bgClass: 'bg-primary/20',
        textClass: 'text-primary',
        borderClass: 'border-primary/30',
    },
    maintenance: {
        label: 'Manutenção',
        bgClass: 'bg-rose-500/10',
        textClass: 'text-rose-500',
        borderClass: 'border-rose-500/20',
    },
}

const FILTER_OPTIONS = [
    { value: 'all', label: 'Todos', count: 12 },
    { value: 'active', label: 'Ativos', count: 8 },
    { value: 'in_trip', label: 'Em Viagem', count: 3 },
    { value: 'maintenance', label: 'Manutenção', count: 1 },
]

export default function FleetList() {
    const navigate = useNavigate()
    const [searchQuery, setSearchQuery] = useState('')
    const [activeFilter, setActiveFilter] = useState('all')
    const { user } = useAuthStore()
    const initials = user?.name?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'FR'

    const filteredVehicles = MOCK_VEHICLES.filter((vehicle) => {
        const matchesSearch =
            vehicle.plate.toLowerCase().includes(searchQuery.toLowerCase()) ||
            vehicle.model.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesFilter = activeFilter === 'all' || vehicle.status === activeFilter
        return matchesSearch && matchesFilter
    })

    return (
        <div className="flex flex-col min-h-full">
            {/* Header with Icon */}
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-2 pb-2">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <Icon name="local_shipping" className="text-2xl" />
                        <h2 className="text-2xl font-bold leading-tight tracking-tight">Frota</h2>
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
                            {initials}
                        </button>
                    </div>
                </div>

                {/* SearchBar */}
                <div className="pb-2">
                    <label className="flex flex-col min-w-40 h-12 w-full">
                        <div className="flex w-full flex-1 items-stretch rounded-xl h-full shadow-sm">
                            <div className="text-slate-400 dark:text-[#cbcb90] flex border-none bg-slate-100 dark:bg-surface-dark items-center justify-center pl-4 rounded-l-xl border-r-0">
                                <Icon name="search" className="text-xl" />
                            </div>
                            <input
                                type="text"
                                placeholder="Pesquisar placa ou modelo..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-xl text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none bg-slate-100 dark:bg-surface-dark focus:border-none h-full placeholder:text-slate-500 dark:placeholder:text-[#cbcb90]/60 px-4 pl-2 text-base font-normal leading-normal"
                            />
                        </div>
                    </label>
                </div>
            </header>

            <main className="flex-1 px-4 py-4 space-y-4 pb-32">
                {/* Quick Filters */}
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {FILTER_OPTIONS.map((filter) => (
                        <button
                            key={filter.value}
                            onClick={() => setActiveFilter(filter.value)}
                            className={cn(
                                'px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors',
                                activeFilter === filter.value
                                    ? 'bg-primary text-black'
                                    : 'bg-slate-100 dark:bg-card-dark text-slate-600 dark:text-slate-300'
                            )}
                        >
                            {filter.label} ({filter.count})
                        </button>
                    ))}
                </div>

                {/* Vehicle List */}
                <div className="space-y-3">
                    {filteredVehicles.map((vehicle) => {
                        const statusConfig = STATUS_CONFIG[vehicle.status]
                        const isInTrip = vehicle.status === 'in_trip'

                        return (
                            <div
                                key={vehicle.id}
                                className="flex flex-col gap-1 bg-white dark:bg-card-dark p-4 rounded-xl border border-slate-100 dark:border-white/5 shadow-sm"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-4">
                                        <div
                                            onClick={() => navigate(`/fleet/${vehicle.id}`)}
                                            className={cn(
                                                'flex items-center justify-center rounded-lg shrink-0 size-12 cursor-pointer hover:scale-105 transition-transform',
                                                isInTrip
                                                    ? 'bg-primary text-black'
                                                    : 'bg-slate-100 dark:bg-surface-dark text-slate-600 dark:text-white'
                                            )}
                                        >
                                            <Icon name="fire_truck" />
                                        </div>
                                        <div className="flex flex-col">
                                            <p className="text-slate-900 dark:text-white text-lg font-bold leading-none mb-1 tracking-tight">
                                                {vehicle.plate}
                                            </p>
                                            <p className="text-slate-500 dark:text-[#cbcb90] text-sm font-medium leading-tight">
                                                {vehicle.model} • {vehicle.type}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col items-end gap-2">
                                        <button className="text-slate-400">
                                            <Icon name="more_vert" />
                                        </button>
                                        <div
                                            className={cn(
                                                'px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border',
                                                statusConfig.bgClass,
                                                statusConfig.textClass,
                                                statusConfig.borderClass
                                            )}
                                        >
                                            {statusConfig.label}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}

                    {filteredVehicles.length === 0 && (
                        <div className="text-center py-12">
                            <Icon name="local_shipping" className="text-5xl text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                            <p className="text-slate-500 dark:text-slate-400">Nenhum veículo encontrado</p>
                        </div>
                    )}
                </div>
            </main>

            {/* FAB with text like mockup */}
            <div className="fixed bottom-24 right-6 z-40">
                <Link
                    to="/fleet/new"
                    className="flex items-center justify-center h-14 px-6 rounded-full bg-primary text-black font-bold shadow-lg shadow-primary/20 active:scale-95 transition-transform gap-2"
                >
                    <Icon name="add" className="text-2xl" />
                    <span>Novo Caminhão</span>
                </Link>
            </div>
        </div>
    )
}
