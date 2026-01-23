import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'

const MOCK_USERS = [
    {
        id: '1',
        name: 'Ricardo Silva',
        email: 'ricardo@ogtransportes.com.br',
        role: 'Motorista',
        validUntil: 'Indefinido',
        status: 'active',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBycNwQoj38f_nWawCaV5mqDA8xUJOfhHGjTm6mO2GRePsQr7GdNEFe0qxcuoioCctMpdJL_N3lK6liQxdY_GFn1iHwQ353Qn8COdnA5GvE3Eu_CxQC5vUEmCECboU_oa39GvkvUbk_H4KoJNViGSmYADBCOxFtTgGg5MJeKKHF10oC8sORz1Ky_uc_lhyYqg8DQAnUZUXMd1ukdEY5ayHWwV1z-9L57qqdZfMdOXEqCbUjA_do1y2TkHA6V-fQfXDekwjrLE6kCG0',
    },
    {
        id: '2',
        name: 'Amanda Costa',
        email: 'amanda.financeiro@og.com',
        role: 'Financeiro',
        validUntil: 'Indefinido',
        status: 'active',
        avatar: null,
    },
    {
        id: '3',
        name: 'João Souza',
        email: 'joao.temp@og.com',
        role: 'Temporário',
        validUntil: '20/12/2024',
        status: 'expiring',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9RAqAeqZ_ElJTRI3SyJCaqYXm77PddvZUi6RE9zcvpplvbWlNaCdzuULfFs37hOea23Or2OTiIn3qGGtgl7ofi0WkZhXG-I8cP_6V-AumaWqtW-MBhffNxbXLm0amncJoJv5jSBwmT6aKtZGXbS9IGKh8KaSQ5UHejHQ5bqVGhUqkGGJOZuOX9SnLLcFB6Eb6NR38lTZod15QZJo-wCDYJGjiN4g0w1SvoAAUvVg-Rf8ol19ZojYLGAeXDJoukyakk-2Xw1RR8IU',
    },
]

export default function UsersPermissions() {
    const navigate = useNavigate()
    const [searchTerm, setSearchTerm] = useState('')

    return (
        <div className="flex flex-col min-h-screen pb-24">
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10">
                            <Icon name="arrow_back" />
                        </button>
                        <h1 className="text-xl font-bold">Usuários</h1>
                    </div>
                    <button className="flex items-center gap-2 bg-primary text-black px-4 py-2 rounded-xl font-bold text-sm shadow-glow hover:bg-primary-300 transition-colors">
                        <Icon name="person_add" />
                        <span>Novo</span>
                    </button>
                </div>

                <div className="relative">
                    <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Buscar por nome ou email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-100 dark:bg-surface-dark pl-10 pr-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-primary text-sm transition-all shadow-inner text-slate-900 dark:text-white"
                    />
                </div>
            </header>

            <main className="p-4 space-y-4">
                {MOCK_USERS.map((user) => (
                    <div key={user.id} className="bg-white dark:bg-card-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-white/5 flex items-center gap-4">
                        <div className="size-12 rounded-full overflow-hidden bg-slate-100 dark:bg-surface-dark flex items-center justify-center shrink-0 border border-slate-200 dark:border-white/10">
                            {user.avatar ? (
                                <img src={user.avatar} alt={user.name} className="size-full object-cover" />
                            ) : (
                                <span className="font-bold text-lg text-slate-400">{user.name[0]}</span>
                            )}
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-slate-900 dark:text-white truncate pr-2">{user.name}</h3>
                                {user.status === 'expiring' && (
                                    <span className="shrink-0 px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-[10px] font-bold uppercase rounded border border-amber-200 dark:border-amber-900/50">
                                        Expira em Breve
                                    </span>
                                )}
                            </div>
                            <p className="text-xs text-slate-500 truncate">{user.email}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="px-2 py-1 bg-slate-100 dark:bg-surface-dark rounded text-[10px] font-medium text-slate-600 dark:text-slate-300 uppercase tracking-wide">
                                    {user.role}
                                </span>
                                {user.validUntil !== 'Indefinido' && (
                                    <span className="text-[10px] text-slate-400">
                                        Até {user.validUntil}
                                    </span>
                                )}
                            </div>
                        </div>

                        <button className="text-slate-400 hover:text-primary transition-colors">
                            <Icon name="more_vert" />
                        </button>
                    </div>
                ))}
            </main>
        </div>
    )
}
