import Icon from '@/components/ui/Icon'
import { useAuthStore } from '@/stores/auth.store'
import { useLocation } from 'react-router-dom'

const PAGE_TITLES: Record<string, string> = {
    '/dashboard': 'Dashboard',
    '/dashboard/driver': 'Meu Dashboard',
    '/dashboard/admin': 'Painel Admin',
    '/fleet': 'Frota',
    '/fleet/new': 'Novo Veículo',
    '/transactions': 'Lançamentos',
    '/fuel': 'Combustível',
    '/checklists': 'Checklists',
    '/checklists/new': 'Novo Checklist',
    '/alerts': 'Alertas',
    '/settings': 'Configurações',
    '/settings/users': 'Usuários',
    '/settings/whatsapp': 'WhatsApp',
    '/settings/messages': 'Mensagens',
}

export default function Header() {
    const { user } = useAuthStore()
    const location = useLocation()

    const title = PAGE_TITLES[location.pathname] || 'OG 2.0'

    // Get user initials
    const initials = user?.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase() || 'OG'

    return (
        <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl px-5 pb-4 pt-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {title}
                </h1>

                <div className="flex items-center space-x-3">
                    {/* Notifications Button */}
                    <button className="relative p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        <Icon name="notifications" className="text-xl text-slate-600 dark:text-slate-400" />
                        {/* Notification dot */}
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800" />
                    </button>

                    {/* User Avatar */}
                    <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center font-bold text-slate-900 text-sm cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all">
                        {initials}
                    </div>
                </div>
            </div>
        </header>
    )
}
