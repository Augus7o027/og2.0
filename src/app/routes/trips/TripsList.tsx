import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/auth.store'

// Tipos
type TripStatus = 'scheduled' | 'active' | 'completed' | 'canceled'

interface Trip {
    id: string
    origin: string
    destination: string
    vehicle: string
    plate: string
    driver: string
    driverAvatar?: string
    status: TripStatus
    expectedDate: string
    cargoType: string
    weight: string
    value: number
}

// Dados mockados
const MOCK_TRIPS: Trip[] = [
    {
        id: '1',
        origin: 'São Paulo, SP',
        destination: 'Curitiba, PR',
        vehicle: 'Volvo FH 540',
        plate: 'ABC-1234',
        driver: 'Carlos Silva',
        driverAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBycNwQoj38f_nWawCaV5mqDA8xUJOfhHGjTm6mO2GRePsQr7GdNEFe0qxcuoioCctMpdJL_N3lK6liQxdY_GFn1iHwQ353Qn8COdnA5GvE3Eu_CxQC5vUEmCECboU_oa39GvkvUbk_H4KoJNViGSmYADBCOxFtTgGg5MJeKKHF10oC8sORz1Ky_uc_lhyYqg8DQAnUZUXMd1ukdEY5ayHWwV1z-9L57qqdZfMdOXEqCbUjA_do1y2TkHA6V-fQfXDekwjrLE6kCG0',
        status: 'active',
        expectedDate: 'Hoje, 18:00',
        cargoType: 'Eletrônicos',
        weight: '12.5 ton',
        value: 4500
    },
    {
        id: '2',
        origin: 'Santos, SP',
        destination: 'Belo Horizonte, MG',
        vehicle: 'Scania R450',
        plate: 'XYZ-9876',
        driver: 'João Souza',
        driverAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9RAqAeqZ_ElJTRI3SyJCaqYXm77PddvZUi6RE9zcvpplvbWlNaCdzuULfFs37hOea23Or2OTiIn3qGGtgl7ofi0WkZhXG-I8cP_6V-AumaWqtW-MBhffNxbXLm0amncJoJv5jSBwmT6aKtZGXbS9IGKh8KaSQ5UHejHQ5bqVGhUqkGGJOZuOX9SnLLcFB6Eb6NR38lTZod15QZJo-wCDYJGjiN4g0w1SvoAAUvVg-Rf8ol19ZojYLGAeXDJoukyakk-2Xw1RR8IU',
        status: 'scheduled',
        expectedDate: 'Amanhã, 08:00',
        cargoType: 'Grãos',
        weight: '30 ton',
        value: 8200
    },
    {
        id: '3',
        origin: 'Curitiba, PR',
        destination: 'Porto Alegre, RS',
        vehicle: 'Mercedes Actros',
        plate: 'HJK-5678',
        driver: 'Pedro Alves',
        driverAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlYYuh1omNMD8vduA15g98UUCodJlwSt9scFE_CkwilgRmpYyG5lK-lLwlxRIIiK5biLEX8cT-Vy0aysPDU02ahaIn2I5mkdC2BlJfZbIbnvdG-8bTmcgsb0krSIYPU42XSI6OCUbdcaYSPhaPKSOWFwsOIfnp7Bd9OdQot9bPOqn-galOzI9e3E9k3OYw9p_Z2hskJ-R1ix1ADQ62rq-jSpYzn0_HmbFFfGseyGljYGysVPRFgRkhCIWWMrkxy-cq1UOunAr7mco',
        status: 'completed',
        expectedDate: 'Ontem, 20:00',
        cargoType: 'Refrigerado',
        weight: '15 ton',
        value: 5100
    }
]

const STATUS_CONFIG = {
    active: {
        label: 'Em Transito',
        bg: 'bg-blue-100 dark:bg-blue-900/30',
        text: 'text-blue-800 dark:text-blue-400',
        border: 'border-blue-200 dark:border-blue-900/50',
        icon: 'local_shipping'
    },
    scheduled: {
        label: 'Agendada',
        bg: 'bg-amber-100 dark:bg-amber-900/30',
        text: 'text-amber-800 dark:text-amber-400',
        border: 'border-amber-200 dark:border-amber-900/50',
        icon: 'calendar_today'
    },
    completed: {
        label: 'Concluída',
        bg: 'bg-green-100 dark:bg-green-900/30',
        text: 'text-green-800 dark:text-green-400',
        border: 'border-green-200 dark:border-green-900/50',
        icon: 'check_circle'
    },
    canceled: {
        label: 'Cancelada',
        bg: 'bg-red-100 dark:bg-red-900/30',
        text: 'text-red-800 dark:text-red-400',
        border: 'border-red-200 dark:border-red-900/50',
        icon: 'cancel'
    }
}

export default function TripsList() {
    const navigate = useNavigate()
    const { user } = useAuthStore()
    const initials = user?.name?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'MO'
    const [viewMode, setViewMode] = useState<'active' | 'history'>('active')
    const [searchQuery, setSearchQuery] = useState('')

    const filteredTrips = MOCK_TRIPS.filter(trip => {
        // Driver Isolation: If user is driver, only show their trips
        if (user?.role === 'driver' && trip.driver !== user.name) {
            return false
        }

        const matchesSearch =
            trip.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.plate.toLowerCase().includes(searchQuery.toLowerCase())

        if (viewMode === 'active') {
            return matchesSearch && (trip.status === 'active' || trip.status === 'scheduled')
        } else {
            return matchesSearch && (trip.status === 'completed' || trip.status === 'canceled')
        }
    })

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
    }

    return (
        <div className="flex flex-col min-h-screen pb-24">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <Icon name="map" className="text-2xl" />
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Viagens</h1>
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

                {/* Search Bar */}
                <div className="relative w-full mb-3">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Icon name="search" className="text-gray-400 dark:text-gray-500" />
                    </div>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="block w-full pl-10 pr-3 py-3 border-none rounded-xl leading-5 bg-slate-100 dark:bg-card-dark text-slate-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-card-dark transition-all shadow-sm"
                        placeholder="Origem, destino, motorista, placa..."
                    />
                </div>

                {/* Tabs */}
                <div className="flex p-1 bg-slate-100 dark:bg-card-dark rounded-xl">
                    <button
                        onClick={() => setViewMode('active')}
                        className={cn(
                            'flex-1 py-2 rounded-lg text-sm font-bold transition-all',
                            viewMode === 'active'
                                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                        )}
                    >
                        Em Andamento
                    </button>
                    <button
                        onClick={() => setViewMode('history')}
                        className={cn(
                            'flex-1 py-2 rounded-lg text-sm font-bold transition-all',
                            viewMode === 'history'
                                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                        )}
                    >
                        Histórico
                    </button>
                </div>
            </header>

            <main className="flex-1 p-4 space-y-4">
                {filteredTrips.length === 0 ? (
                    <div className="text-center py-12">
                        <Icon name="local_shipping" className="text-5xl text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                        <p className="text-slate-500 dark:text-slate-400">Nenhuma viagem encontrada</p>
                    </div>
                ) : (
                    filteredTrips.map((trip) => {
                        const status = STATUS_CONFIG[trip.status]
                        const isDriver = user?.role === 'driver'

                        return (
                            <div
                                key={trip.id}
                                className="bg-white dark:bg-card-dark p-4 rounded-xl border border-slate-100 dark:border-white/5 shadow-sm active:scale-[0.99] transition-all"
                            >
                                <div onClick={() => navigate(`/trips/${trip.id}`)} className="cursor-pointer">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-2">
                                            <div className={cn("p-1.5 rounded-lg", status.bg, status.text)}>
                                                <Icon name={status.icon} className="text-lg" />
                                            </div>
                                            <span className={cn("text-xs font-bold uppercase tracking-wider", status.text)}>
                                                {status.label}
                                            </span>
                                        </div>
                                        <span className="text-xs font-medium text-slate-400">
                                            {trip.expectedDate}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="flex-1">
                                            <p className="text-xs text-slate-400 uppercase font-bold mb-1">Origem</p>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{trip.origin}</p>
                                        </div>
                                        <Icon name="arrow_forward" className="text-slate-300" />
                                        <div className="flex-1 text-right">
                                            <p className="text-xs text-slate-400 uppercase font-bold mb-1">Destino</p>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{trip.destination}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-white/5 rounded-lg mb-3">
                                        <div className="size-8 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden shrink-0">
                                            {trip.driverAvatar && <img src={trip.driverAvatar} className="w-full h-full object-cover" />}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{trip.driver}</p>
                                            <p className="text-[10px] text-slate-500 truncate">{trip.vehicle} • {trip.plate}</p>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center text-xs border-t border-slate-100 dark:border-white/5 pt-3">
                                        <span className="text-slate-500">{trip.cargoType} • {trip.weight}</span>
                                        <span className="font-bold text-success text-sm">{formatCurrency(trip.value)}</span>
                                    </div>
                                </div>

                                {/* Driver Action Button */}
                                {isDriver && trip.status === 'scheduled' && (
                                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/5">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                // TODO: Implement accept logic
                                                alert('Viagem aceita com sucesso!')
                                            }}
                                            className="w-full py-3 bg-primary text-slate-900 font-bold rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                                        >
                                            <Icon name="check_circle" />
                                            Aceitar Viagem
                                        </button>
                                    </div>
                                )}
                            </div>
                        )
                    })
                )}
            </main>

            {/* FAB */}
            {/* FAB - Only for Managers */}
            {user?.role !== 'driver' && (
                <div className="fixed bottom-24 right-4 z-30">
                    <button
                        onClick={() => navigate('/trips/new')}
                        className="bg-primary hover:bg-primary-dark text-slate-900 rounded-2xl h-14 px-6 flex items-center gap-2 shadow-lg hover:shadow-xl transition-all active:scale-95 font-bold"
                    >
                        <Icon name="add" className="text-xl" />
                        <span>Nova Viagem</span>
                    </button>
                </div>
            )}
        </div>
    )
}
