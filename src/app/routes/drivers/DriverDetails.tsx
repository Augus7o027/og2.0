import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'

export default function DriverDetails() {
    const navigate = useNavigate()
    // const { id } = useParams()

    // Mock Data (would fetch by ID in real app)
    const driver = {
        id: '1',
        name: 'Carlos Oliveira',
        cnh: '12345678900',
        category: 'E',
        validity: '12/2025',
        status: 'active',
        phone: '(11) 98765-4321',
        email: 'carlos.oliveira@transportadora.com',
        address: 'Rua das Flores, 123 - São Paulo/SP',
        admissionDate: '15/03/2022',
        vehicle: 'VOLVO FH 540',
        plate: 'ABC-1234',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBycNwQoj38f_nWawCaV5mqDA8xUJOfhHGjTm6mO2GRePsQr7GdNEFe0qxcuoioCctMpdJL_N3lK6liQxdY_GFn1iHwQ353Qn8COdnA5GvE3Eu_CxQC5vUEmCECboU_oa39GvkvUbk_H4KoJNViGSmYADBCOxFtTgGg5MJeKKHF10oC8sORz1Ky_uc_lhyYqg8DQAnUZUXMd1ukdEY5ayHWwV1z-9L57qqdZfMdOXEqCbUjA_do1y2TkHA6V-fQfXDekwjrLE6kCG0',
        stats: {
            trips: 142,
            km: 15600,
            avgConsumption: '2.8 km/l',
            safetyScore: 98
        }
    }

    return (
        <div className="flex flex-col min-h-screen pb-8">
            {/* Header / Hero */}
            <div className="relative bg-slate-900 pb-16 pt-8 px-4 overflow-hidden rounded-b-[40px] shadow-2xl">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
                </div>

                {/* Navbar */}
                <div className="relative z-10 flex items-center justify-between mb-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full text-white backdrop-blur-md transition-colors"
                    >
                        <Icon name="arrow_back" />
                    </button>
                    <div className="flex gap-2">
                        <button className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full text-white backdrop-blur-md transition-colors">
                            <Icon name="edit" />
                        </button>
                        <button className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full text-white backdrop-blur-md transition-colors">
                            <Icon name="more_vert" />
                        </button>
                    </div>
                </div>

                {/* Profile Info */}
                <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="size-28 rounded-full border-4 border-white/10 shadow-2xl overflow-hidden mb-4 relative group">
                        <img
                            src={driver.avatar}
                            alt={driver.name}
                            className="w-full h-full object-cover"
                        />
                        <div className={`absolute bottom-0 right-0 size-6 rounded-full border-4 border-slate-900 ${driver.status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    </div>

                    <h1 className="text-2xl font-bold text-white mb-1">{driver.name}</h1>
                    <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
                        <Icon name="badge" className="text-primary" />
                        <span className="font-mono tracking-wider">{driver.cnh} ({driver.category})</span>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-3 w-full max-w-sm">
                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/5">
                            <span className="text-xs text-slate-400 block mb-1">Viagens</span>
                            <span className="text-lg font-bold text-white">{driver.stats.trips}</span>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/5">
                            <span className="text-xs text-slate-400 block mb-1">Nota</span>
                            <span className="text-lg font-bold text-emerald-400">{driver.stats.safetyScore}</span>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/5">
                            <span className="text-xs text-slate-400 block mb-1">Média</span>
                            <span className="text-lg font-bold text-white">{driver.stats.avgConsumption}</span>
                        </div>
                    </div>
                </div>
            </div>

            <main className="px-4 -mt-8 relative z-20 space-y-4">
                {/* Personal Info Card */}
                <div className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-white/5">
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                        <Icon name="person" className="text-primary" />
                        Dados Pessoais
                    </h2>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 p-3 bg-slate-50 dark:bg-surface-dark rounded-xl">
                            <div className="size-10 rounded-full bg-slate-200 dark:bg-white/5 flex items-center justify-center text-slate-500">
                                <Icon name="phone" />
                            </div>
                            <div>
                                <span className="text-xs text-slate-400 block">Celular</span>
                                <span className="text-sm font-bold text-slate-900 dark:text-white">{driver.phone}</span>
                            </div>
                            <button className="ml-auto p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors">
                                <Icon name="chat" />
                            </button>
                        </div>

                        <div className="flex items-center gap-4 p-3 bg-slate-50 dark:bg-surface-dark rounded-xl">
                            <div className="size-10 rounded-full bg-slate-200 dark:bg-white/5 flex items-center justify-center text-slate-500">
                                <Icon name="mail" />
                            </div>
                            <div>
                                <span className="text-xs text-slate-400 block">E-mail</span>
                                <span className="text-sm font-bold text-slate-900 dark:text-white">{driver.email}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-slate-50 dark:bg-surface-dark rounded-xl">
                                <span className="text-xs text-slate-400 block mb-1">Admissão</span>
                                <span className="text-sm font-bold text-slate-900 dark:text-white">{driver.admissionDate}</span>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-surface-dark rounded-xl">
                                <span className="text-xs text-slate-400 block mb-1">Validade CNH</span>
                                <span className="text-sm font-bold text-slate-900 dark:text-white">{driver.validity}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Current Vehicle */}
                <div className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-white/5">
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Icon name="local_shipping" className="text-primary" />
                        Veículo Atual
                    </h2>

                    <div className="flex items-center gap-4">
                        <div className="size-14 rounded-2xl bg-slate-100 dark:bg-surface-dark flex items-center justify-center text-slate-400 dark:text-slate-500">
                            <Icon name="truck" className="text-2xl" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg">{driver.vehicle}</h3>
                            <span className="text-sm text-slate-500 font-mono bg-slate-100 dark:bg-white/5 px-2 py-0.5 rounded textxs">{driver.plate}</span>
                        </div>
                        <button className="ml-auto text-primary text-sm font-bold">Trocar</button>
                    </div>
                </div>

                {/* Recent Activity Mock */}
                <div className="flex justify-between items-center px-2 pt-2">
                    <h2 className="font-bold text-slate-900 dark:text-white">Atividade Recente</h2>
                    <button className="text-xs font-bold text-primary">Ver tudo</button>
                </div>

                <div className="space-y-3">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="bg-white dark:bg-card-dark p-4 rounded-xl border border-slate-100 dark:border-white/5 flex items-center gap-4">
                            <div className="size-10 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                <Icon name="route" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-slate-900 dark:text-white text-sm">Viagem para Santos</h4>
                                <span className="text-xs text-slate-500">Ontem, 14:30 • Check-in</span>
                            </div>
                            <span className="text-xs font-bold text-emerald-500">Concluída</span>
                        </div>
                    ))}
                </div>

            </main>
        </div>
    )
}
