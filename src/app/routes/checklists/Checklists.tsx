import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/auth.store'

const MOCK_CHECKLISTS = [
    {
        id: '1',
        title: 'Vistoria Semanal',
        driver: 'Carlos Silva',
        vehicle: 'ABC-1234 • Scania R450',
        driverImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1ZJRZdA0qxXjgoE9BmqiiMi8Ox6eZA8xCwpcD5zI_cPOtLglbNK8wdeCFAaKIiDbfzqX6CS45WW7wV35JHNnzALi4TLBbFcNstJ3R-W6GmV_5H8XhpOtsmmJ9l4i2s9FfBXWSIENte3o5vg-650OnFZETgIEr-dbm8CtMB5Ss43rzlrv-ufov4n--_4o7UhzRb7EbbNqxdII5fQEMyP2NzAlx5aFOLXV3rbzity2woF-4xIuPPj3nk2bp3L_7cGVdXJ6NElJltQg',
        status: 'late',
        date: '12 Out, 08:00',
    },
    {
        id: '2',
        title: 'Vistoria Pré-Viagem',
        driver: 'João Souza',
        vehicle: 'XYZ-9876 • Volvo FH',
        driverImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9RAqAeqZ_ElJTRI3SyJCaqYXm77PddvZUi6RE9zcvpplvbWlNaCdzuULfFs37hOea23Or2OTiIn3qGGtgl7ofi0WkZhXG-I8cP_6V-AumaWqtW-MBhffNxbXLm0amncJoJv5jSBwmT6aKtZGXbS9IGKh8KaSQ5UHejHQ5bqVGhUqkGGJOZuOX9SnLLcFB6Eb6NR38lTZod15QZJo-wCDYJGjiN4g0w1SvoAAUvVg-Rf8ol19ZojYLGAeXDJoukyakk-2Xw1RR8IU',
        status: 'scheduled',
        date: '12 Out, 14:00',
    },
    {
        id: '3',
        title: 'Manutenção Pneus',
        driver: 'Pedro Alves',
        vehicle: 'HJK-5678 • Mercedes Actros',
        driverImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlYYuh1omNMD8vduA15g98UUCodJlwSt9scFE_CkwilgRmpYyG5lK-lLwlxRIIiK5biLEX8cT-Vy0aysPDU02ahaIn2I5mkdC2BlJfZbIbnvdG-8bTmcgsb0krSIYPU42XSI6OCUbdcaYSPhaPKSOWFwsOIfnp7Bd9OdQot9bPOqn-galOzI9e3E9k3OYw9p_Z2hskJ-R1ix1ADQ62rq-jSpYzn0_HmbFFfGseyGljYGysVPRFgRkhCIWWMrkxy-cq1UOunAr7mco',
        status: 'completed',
        date: '11 Out, 16:30',
    },
]

const STATUS_CONFIG = {
    late: {
        label: 'Atrasado',
        bg: 'bg-red-100 dark:bg-red-900/30',
        text: 'text-red-800 dark:text-red-400',
        border: 'border-red-200 dark:border-red-900/50',
        icon: 'schedule',
        iconClass: ''
    },
    scheduled: {
        label: 'Agendado',
        bg: 'bg-blue-100 dark:bg-blue-900/30',
        text: 'text-blue-800 dark:text-blue-400',
        border: 'border-blue-200 dark:border-blue-900/50',
        icon: 'schedule',
        iconClass: ''
    },
    completed: {
        label: 'Concluído',
        bg: 'bg-green-100 dark:bg-green-900/30',
        text: 'text-green-800 dark:text-green-400',
        border: 'border-green-200 dark:border-green-900/50',
        icon: 'check_circle',
        iconClass: 'text-green-500 filled',
    },
}

// ... (MOCK_CHECKLISTS and STATUS_CONFIG remain unchanged)

export default function Checklists() {
    const navigate = useNavigate()
    const { user } = useAuthStore()
    const [viewMode, setViewMode] = useState<'active' | 'history'>('active')

    const filteredChecklists = MOCK_CHECKLISTS.filter(item => {
        // Driver Isolation
        if (user?.role === 'driver' && item.driver !== user.name) {
            return false
        }
        return true
    })

    return (
        <div className="flex flex-col min-h-full pb-20">
            <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
                <div className="flex items-center justify-between p-4 h-16">
                    <button className="flex items-center justify-center text-slate-800 dark:text-white p-2 -ml-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-lg font-bold flex-1 text-center">Checklists</h1>
                    <div className="flex items-center justify-end w-10">
                        <button className="flex items-center justify-center overflow-hidden rounded-full size-10 border-2 border-primary/50">
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCleMuig98BCPTvm9Du9GGDcBx5BI8iZqy49mz4E7lD5jvwsuXcbKbSJ7BfHJojT-md9YgOl70wdE1Lm6Nki7F_54X6Xc0XGU4wbHAebS6DiV4JUzTF2t6iqdZmuqIwqICHxGihyPISpA7t_mf7xcu1cdwYhgRJ_T7KKfAba50a27LG_uQHkV5nXZwfp9nEWhMLNG-W2MTA8EmAzaPCW_VBoiPfNoYysxL3TseaVi8VzvTlh5LzQ5hpnb2UMnGmNXtIiUNqfjdIcGU"
                                alt="User Profile"
                                className="size-full object-cover"
                            />
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-1 w-full max-w-md mx-auto px-4 pt-4 flex flex-col gap-6">
                {/* Search Bar */}
                <div className="relative w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Icon name="search" className="text-gray-400 dark:text-gray-500" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-3 border-none rounded-xl leading-5 bg-white dark:bg-surface-dark text-slate-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-surface-dark transition-all shadow-sm"
                        placeholder="Buscar motorista ou placa..."
                    />
                </div>

                {/* Segmented Tabs */}
                <div className="p-1 bg-gray-200 dark:bg-surface-dark rounded-xl flex shadow-inner">
                    <button
                        onClick={() => setViewMode('active')}
                        className={cn(
                            'flex-1 flex items-center justify-center py-2 rounded-lg text-sm font-semibold transition-all duration-200',
                            viewMode === 'active'
                                ? 'bg-white dark:bg-primary text-slate-900 shadow-sm'
                                : 'text-gray-500 dark:text-gray-400'
                        )}
                    >
                        Ativos
                    </button>
                    <button
                        onClick={() => setViewMode('history')}
                        className={cn(
                            'flex-1 flex items-center justify-center py-2 rounded-lg text-sm font-semibold transition-all duration-200',
                            viewMode === 'history'
                                ? 'bg-white dark:bg-primary text-slate-900 shadow-sm'
                                : 'text-gray-500 dark:text-gray-400'
                        )}
                    >
                        Histórico
                    </button>
                </div>

                {/* List */}
                <div className="flex flex-col gap-3">
                    {filteredChecklists.map((item) => {
                        const config = STATUS_CONFIG[item.status as keyof typeof STATUS_CONFIG]
                        return (
                            <div
                                key={item.id}
                                onClick={() => navigate(`/checklists/${item.id}`)}
                                className="bg-white dark:bg-card-dark rounded-xl p-4 shadow-sm border border-slate-100 dark:border-white/5 hover:border-primary/30 transition-all cursor-pointer group active:scale-[0.98]"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-base text-slate-800 dark:text-gray-100 group-hover:text-primary transition-colors">
                                        {item.title}
                                    </h3>
                                    <span className={cn(
                                        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
                                        config.bg,
                                        config.text,
                                        config.border
                                    )}>
                                        {config.label}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 mb-3">
                                    <div className="size-8 rounded-full overflow-hidden bg-gray-200 shrink-0">
                                        <img src={item.driverImg} alt={item.driver} className="size-full object-cover" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium text-slate-700 dark:text-gray-300">
                                            {item.driver}
                                        </span>
                                        <span className="text-xs text-gray-500 dark:text-gray-500">
                                            {item.vehicle}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-3 mt-1">
                                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 gap-1">
                                        <Icon
                                            name={config.icon}
                                            className={cn("text-[16px]", config.iconClass)}
                                        />
                                        {item.date}
                                    </div>
                                    <Icon name="chevron_right" className="text-gray-400 dark:text-gray-600 group-hover:text-primary transition-colors" />
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="h-24"></div>
            </main>

            {/* FAB */}
            <div className="fixed bottom-24 right-4 z-30">
                <button className="bg-primary hover:bg-primary-dark text-slate-900 rounded-2xl size-14 flex items-center justify-center shadow-lg hover:shadow-xl transition-all active:scale-95 group">
                    <Icon name="add" className="text-3xl font-bold group-hover:rotate-90 transition-transform duration-300" />
                </button>
            </div>
        </div>
    )
}
