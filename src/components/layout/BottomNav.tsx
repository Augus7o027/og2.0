import { NavLink } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useAuthStore } from '@/stores/auth.store'
import { cn } from '@/lib/utils'

interface NavItem {
    path: string
    label: string
    icon: string
    roles?: string[]
}

const NAV_ITEMS: NavItem[] = [
    { path: '/dashboard', label: 'Início', icon: 'dashboard' },
    { path: '/trips', label: 'Viagens', icon: 'map' },
    { path: '/fleet', label: 'Frota', icon: 'local_shipping' },
    { path: '/drivers', label: 'Motoristas', icon: 'person' },
    { path: '/transactions', label: 'Financeiro', icon: 'payments' },
    { path: '/settings', label: 'Ajustes', icon: 'settings' },
]

// Simplified nav for drivers
const DRIVER_NAV_ITEMS: NavItem[] = [
    { path: '/dashboard/driver', label: 'Início', icon: 'dashboard' },
    { path: '/trips', label: 'Viagens', icon: 'map' },
    { path: '/transactions', label: 'Despesas', icon: 'receipt_long' },
    { path: '/checklists', label: 'Tarefas', icon: 'checklist' },
    { path: '/ranking', label: 'Ranking', icon: 'emoji_events' },
    { path: '/settings', label: 'Perfil', icon: 'person_outline' },
]

export default function BottomNav() {
    const { user } = useAuthStore()

    const isDriver = user?.role === 'driver'
    const items = isDriver ? DRIVER_NAV_ITEMS : NAV_ITEMS

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 py-3 pb-8 flex justify-between items-center z-50">
            {items.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                        cn(
                            'flex flex-col items-center gap-1 group transition-colors',
                            isActive
                                ? 'text-primary'
                                : 'text-slate-400 dark:text-slate-500 hover:text-primary'
                        )
                    }
                >
                    {({ isActive }) => (
                        <>
                            <Icon
                                name={item.icon}
                                filled={isActive}
                                className={cn(
                                    'text-2xl',
                                    isActive && 'text-primary'
                                )}
                            />
                            <span
                                className={cn(
                                    'text-[10px]',
                                    isActive ? 'font-bold' : 'font-medium'
                                )}
                            >
                                {item.label}
                            </span>
                        </>
                    )}
                </NavLink>
            ))}
        </nav>
    )
}
