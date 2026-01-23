import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/auth.store'

type DriverStatus = 'active' | 'on_trip' | 'vacation' | 'inactive'

const MOCK_DRIVERS = [
    {
        id: '1',
        name: 'Carlos Oliveira',
        cnh: '12345678900',
        category: 'E',
        status: 'active' as DriverStatus,
        phone: '(11) 98765-4321',
        vehicle: 'VOLVO FH 540',
        plate: 'ABC-1234',
        performance: 98,
        trips: 142,
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBycNwQoj38f_nWawCaV5mqDA8xUJOfhHGjTm6mO2GRePsQr7GdNEFe0qxcuoioCctMpdJL_N3lK6liQxdY_GFn1iHwQ353Qn8COdnA5GvE3Eu_CxQC5vUEmCECboU_oa39GvkvUbk_H4KoJNViGSmYADBCOxFtTgGg5MJeKKHF10oC8sORz1Ky_uc_lhyYqg8DQAnUZUXMd1ukdEY5ayHWwV1z-9L57qqdZfMdOXEqCbUjA_do1y2TkHA6V-fQfXDekwjrLE6kCG0'
    },
    {
        id: '2',
        name: 'Roberto Santos',
        cnh: '09876543211',
        category: 'E',
        status: 'on_trip' as DriverStatus,
        phone: '(11) 91234-5678',
        vehicle: 'SCANIA R450',
        plate: 'XYZ-9876',
        performance: 92,
        trips: 89,
        avatar: null
    },
    {
        id: '3',
        name: 'Marcos Silva',
        cnh: '56789012344',
        category: 'D',
        status: 'vacation' as DriverStatus,
        phone: '(11) 99999-8888',
        vehicle: null,
        plate: null,
        performance: 85,
        trips: 45,
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9RAqAeqZ_ElJTRI3SyJCaqYXm77PddvZUi6RE9zcvpplvbWlNaCdzuULfFs37hOea23Or2OTiIn3qGGtgl7ofi0WkZhXG-I8cP_6V-AumaWqtW-MBhffNxbXLm0amncJoJv5jSBwmT6aKtZGXbS9IGKh8KaSQ5UHejHQ5bqVGhUqkGGJOZuOX9SnLLcFB6Eb6NR38lTZod15QZJo-wCDYJGjiN4g0w1SvoAAUvVg-Rf8ol19ZojYLGAeXDJoukyakk-2Xw1RR8IU'
    }
]

export default function DriverList() {
    const navigate = useNavigate()
    const { user } = useAuthStore()
    const initials = user?.name?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'MO'
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<string>('all')

    const filteredDrivers = MOCK_DRIVERS.filter(driver => {
        const matchesSearch = driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            driver.cnh.includes(searchTerm)
        const matchesStatus = statusFilter === 'all' || driver.status === statusFilter
        return matchesSearch && matchesStatus
    })

    const getStatusColor = (status: DriverStatus) => {
        switch (status) {
            case 'active': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
            case 'on_trip': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
            case 'vacation': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
            case 'inactive': return 'bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400'
            default: return 'bg-slate-100 text-slate-700'
        }
    }

    const getStatusLabel = (status: DriverStatus) => {
        switch (status) {
            case 'active': return 'Disponível'
            case 'on_trip': return 'Em Viagem'
            case 'vacation': return 'Férias'
            case 'inactive': return 'Inativo'
            default: return status
        }
    }

    return (
        <div className="flex flex-col min-h-screen pb-24">
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <Icon name="person" className="text-2xl" />
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Motoristas</h1>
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

                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Buscar motorista..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-slate-100 dark:bg-surface-dark pl-10 pr-4 py-2.5 rounded-xl border-none focus:ring-2 focus:ring-primary text-sm shadow-inner text-slate-900 dark:text-white"
                        />
                    </div>
                    <button
                        onClick={() => navigate('/drivers/new')}
                        className="bg-primary text-slate-900 px-4 py-2.5 rounded-xl font-bold shadow-glow hover:bg-primary/90 transition-colors flex items-center gap-2"
                    >
                        <Icon name="add" />
                        <span className="hidden sm:inline">Novo</span>
                    </button>
                </div>

                <div className="flex gap-2 mt-3 overflow-x-auto pb-2 no-scrollbar">
                    {['all', 'active', 'on_trip', 'vacation'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={cn(
                                "px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors",
                                statusFilter === status
                                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                                    : "bg-slate-100 text-slate-600 dark:bg-surface-dark dark:text-slate-400"
                            )}
                        >
                            {status === 'all' ? 'Todos' : getStatusLabel(status as DriverStatus)}
                        </button>
                    ))}
                </div>
            </header>

            <main className="p-4 space-y-4">
                {filteredDrivers.map((driver) => (
                    <div
                        key={driver.id}
                        onClick={() => navigate(`/drivers/${driver.id}`)}
                        className="bg-white dark:bg-card-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-white/5 relative overflow-hidden cursor-pointer hover:border-primary/50 transition-all active:scale-[0.99]"
                    >
                        <div className="flex items-start gap-4">
                            <div className="size-14 rounded-full bg-slate-100 dark:bg-surface-dark flex items-center justify-center shrink-0 overflow-hidden border-2 border-white dark:border-slate-800 shadow-sm">
                                {driver.avatar ? (
                                    <img src={driver.avatar} alt={driver.name} className="w-full h-full object-cover" />
                                ) : (
                                    <Icon name="person" className="text-2xl text-slate-400" />
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-slate-900 dark:text-white truncate text-lg">{driver.name}</h3>
                                    <button className="text-slate-400 hover:text-primary transition-colors p-1">
                                        <Icon name="more_vert" />
                                    </button>
                                </div>

                                <span className={cn(
                                    "px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider inline-block mb-3",
                                    getStatusColor(driver.status)
                                )}>
                                    {getStatusLabel(driver.status)}
                                </span>

                                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                                    <div className="flex items-center gap-1.5 text-slate-500">
                                        <Icon name="badge" className="text-slate-400" />
                                        <span>CNH {driver.category}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-slate-500">
                                        <Icon name="phone" className="text-slate-400" />
                                        <span>{driver.phone}</span>
                                    </div>
                                    {driver.vehicle && (
                                        <div className="flex items-center gap-1.5 text-slate-500 col-span-2">
                                            <Icon name="local_shipping" className="text-slate-400" />
                                            <span className="truncate">{driver.vehicle} • {driver.plate}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-400 uppercase font-bold">Performance</span>
                                <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                                    <Icon name="trending_up" className="text-sm" />
                                    <span>{driver.performance}%</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] text-slate-400 uppercase font-bold">Viagens</span>
                                <span className="text-slate-900 dark:text-white font-bold">{driver.trips}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </main>
        </div>
    )
}
