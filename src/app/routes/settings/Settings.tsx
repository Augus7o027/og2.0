import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/stores/auth.store'

const SETTINGS_GROUPS = [
    {
        title: 'Geral',
        items: [
            {
                icon: 'business',
                label: 'Dados da Empresa',
                description: 'CNPJ, Endereço e Contato',
                link: '/settings/company',
                bg: 'bg-blue-100 dark:bg-blue-900/20',
                color: 'text-blue-600 dark:text-blue-400',
            },
            {
                icon: 'group',
                label: 'Usuários e Permissões',
                description: 'Gerenciar acesso da equipe',
                link: '/settings/users',
                bg: 'bg-purple-100 dark:bg-purple-900/20',
                color: 'text-purple-600 dark:text-purple-400',
            },
        ],
    },
    {
        title: 'Integrações',
        items: [
            {
                icon: 'chat',
                label: 'WhatsApp Business',
                description: 'Configurar API e Bots',
                link: '/settings/whatsapp',
                bg: 'bg-green-100 dark:bg-green-900/20',
                color: 'text-green-600 dark:text-green-400',
            },
            {
                icon: 'history',
                label: 'Logs de Mensagens',
                description: 'Histórico de envios e erros',
                link: '/settings/messages',
                bg: 'bg-amber-100 dark:bg-amber-900/20',
                color: 'text-amber-600 dark:text-amber-400',
            },
        ],
    },
    {
        title: 'Preferências',
        items: [
            {
                icon: 'notifications',
                label: 'Notificações',
                description: 'Alertas e avisos sonoros',
                link: '/settings/notifications',
                bg: 'bg-rose-100 dark:bg-rose-900/20',
                color: 'text-rose-600 dark:text-rose-400',
            },
            {
                icon: 'palette',
                label: 'Aparência',
                description: 'Tema e customização',
                link: '/settings/theme',
                bg: 'bg-slate-100 dark:bg-slate-800',
                color: 'text-slate-600 dark:text-slate-400',
            },
        ],
    },
]

export default function Settings() {
    const navigate = useNavigate()
    const { user, logout } = useAuthStore()
    const isDriver = user?.role === 'driver'

    const filteredGroups = SETTINGS_GROUPS.map(group => ({
        ...group,
        items: group.items.filter(item => {
            if (isDriver) {
                // Drivers only see these options
                const allowedLinks = ['/settings/theme', '/settings/notifications']
                return allowedLinks.includes(item.link)
            }
            return true
        })
    })).filter(group => group.items.length > 0)

    return (
        <div className="flex flex-col min-h-screen pb-24">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center gap-3 mb-2">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10">
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-xl font-bold">Configurações</h1>
                </div>
            </header>

            <main className="flex-1 p-4 space-y-6">
                {filteredGroups.map((group) => (
                    <section key={group.title}>
                        <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 px-1">
                            {group.title}
                        </h2>
                        <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-white/5">
                            {group.items.map((item, index) => (
                                <button
                                    key={item.label}
                                    onClick={() => navigate(item.link)}
                                    className={cn(
                                        "w-full flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors text-left",
                                        index !== group.items.length - 1 && "border-b border-slate-100 dark:border-white/5"
                                    )}
                                >
                                    <div className={cn("size-10 rounded-xl flex items-center justify-center shrink-0", item.bg, item.color)}>
                                        <Icon name={item.icon} className="text-xl" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-slate-900 dark:text-white truncate">
                                            {item.label}
                                        </h3>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                            {item.description}
                                        </p>
                                    </div>
                                    <Icon name="chevron_right" className="text-slate-400" />
                                </button>
                            ))}
                        </div>
                    </section>
                ))}

                <button
                    onClick={() => {
                        logout()
                        navigate('/login')
                    }}
                    className="w-full mt-6 p-4 rounded-2xl bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 font-bold flex items-center justify-center gap-2 hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                >
                    <Icon name="logout" />
                    Sair da Conta
                </button>

                <p className="text-center text-xs text-slate-400 dark:text-slate-600 mt-8">
                    Versão 2.4.0 (Build 2024.10)
                </p>
            </main>
        </div>
    )
}
