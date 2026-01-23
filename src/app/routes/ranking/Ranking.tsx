import { useNavigate } from 'react-router-dom'
import { TrendingUp, TrendingDown, Trophy } from 'lucide-react'
import Icon from '@/components/ui/Icon'
import { useAuthStore } from '@/stores/auth.store'
import { cn } from '@/lib/utils'

// Mock Data (Shared with FuelAnalysis for consistency)
const MOCK_DRIVER_RANKING = [
    { id: '1', name: 'Ricardo Silva', plate: 'ABC-1234', avg: 3.2, status: 'good' },
    { id: '2', name: 'Carlos Oliveira', plate: 'XYZ-5678', avg: 2.9, status: 'good' },
    { id: '3', name: 'Marcos Silva', plate: 'DEF-9012', avg: 2.6, status: 'average' },
    { id: '4', name: 'Jefferson Santos', plate: 'GHI-3456', avg: 2.1, status: 'bad' },
]

export default function Ranking() {
    const navigate = useNavigate()
    const { user } = useAuthStore()

    // Find current user's rank
    const userRankIndex = MOCK_DRIVER_RANKING.findIndex(d => d.name === user?.name)
    const currentUserStats = userRankIndex >= 0 ? MOCK_DRIVER_RANKING[userRankIndex] : null

    return (
        <div className="flex flex-col min-h-screen pb-24 bg-background-light dark:bg-background-dark">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center gap-3 mb-2">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors">
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Ranking</h1>
                </div>
            </header>

            <main className="px-4 py-6 space-y-6">
                {/* Hero Card for Current User */}
                {currentUserStats && (
                    <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-6 text-white shadow-xl shadow-primary/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-20 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />

                        <div className="relative z-10 flex items-center justify-between">
                            <div>
                                <p className="text-primary-foreground/80 text-sm font-medium mb-1">Sua Posição</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-bold">#{userRankIndex + 1}</span>
                                    <span className="text-sm opacity-80">de {MOCK_DRIVER_RANKING.length}</span>
                                </div>
                            </div>
                            <div className="size-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20">
                                <Trophy className="size-8 text-white" />
                            </div>
                        </div>

                        <div className="mt-6 flex items-center gap-4 pt-4 border-t border-white/20">
                            <div>
                                <p className="text-xs text-primary-foreground/70">Média Geral</p>
                                <p className="text-xl font-bold">{currentUserStats.avg} km/L</p>
                            </div>
                            <div className="h-8 w-px bg-white/20" />
                            <div>
                                <p className="text-xs text-primary-foreground/70">Status</p>
                                <div className="flex items-center gap-1 font-bold">
                                    {currentUserStats.status === 'good' ? (
                                        <>
                                            <TrendingUp className="size-4" />
                                            <span>Ótimo</span>
                                        </>
                                    ) : currentUserStats.status === 'bad' ? (
                                        <>
                                            <TrendingDown className="size-4" />
                                            <span>Atenção</span>
                                        </>
                                    ) : (
                                        <span>Médio</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Full Ranking List */}
                <div className="space-y-4">
                    <h2 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                        <Icon name="leaderboard" className="text-primary" />
                        Classificação Geral
                    </h2>

                    <div className="space-y-3">
                        {MOCK_DRIVER_RANKING.map((driver, index) => {
                            const isCurrentUser = driver.name === user?.name

                            return (
                                <div
                                    key={driver.id}
                                    className={cn(
                                        "p-4 rounded-2xl flex items-center justify-between border transition-all",
                                        isCurrentUser
                                            ? "bg-primary/5 border-primary/30 shadow-sm"
                                            : "bg-white dark:bg-card-dark border-slate-100 dark:border-white/5"
                                    )}
                                >
                                    <div className="flex items-center gap-4">
                                        <div
                                            className={cn(
                                                "size-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0",
                                                index === 0 ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" :
                                                    index === 1 ? "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300" :
                                                        index === 2 ? "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400" :
                                                            "bg-slate-100 dark:bg-slate-800 text-slate-500"
                                            )}
                                        >
                                            {index + 1}º
                                        </div>
                                        <div>
                                            <p className={cn(
                                                "font-bold text-sm",
                                                isCurrentUser ? "text-primary" : "text-slate-900 dark:text-white"
                                            )}>
                                                {driver.name} {isCurrentUser && '(Você)'}
                                            </p>
                                            <p className="text-xs text-slate-500">{driver.plate}</p>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <p className={cn(
                                            "font-bold text-base",
                                            driver.status === 'good' ? 'text-emerald-500' :
                                                driver.status === 'bad' ? 'text-red-500' : 'text-amber-500'
                                        )}>
                                            {driver.avg}
                                        </p>
                                        <span className="text-[10px] text-slate-400 uppercase font-bold">km/L</span>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </main>
        </div>
    )
}
