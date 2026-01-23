import { useNavigate, useParams } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn, formatCurrency } from '@/lib/utils'

export default function TransactionDetails() {
    const navigate = useNavigate()
    const { id } = useParams()

    // Mock Data - In a real app, fetch by ID
    const transaction = {
        id: id || '1',
        driverName: 'Ricardo Silva',
        driverAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBycNwQoj38f_nWawCaV5mqDA8xUJOfhHGjTm6mO2GRePsQr7GdNEFe0qxcuoioCctMpdJL_N3lK6liQxdY_GFn1iHwQ353Qn8COdnA5GvE3Eu_CxQC5vUEmCECboU_oa39GvkvUbk_H4KoJNViGSmYADBCOxFtTgGg5MJeKKHF10oC8sORz1Ky_uc_lhyYqg8DQAnUZUXMd1ukdEY5ayHWwV1z-9L57qqdZfMdOXEqCbUjA_do1y2TkHA6V-fQfXDekwjrLE6kCG0',
        plate: 'ABC-1234',
        description: 'Abastecimento Posto São José - Diesel S10',
        category: 'Combustível',
        categoryColor: 'amber',
        amount: 1450,
        type: 'expense',
        date: '24/10/2023',
        time: '14:32',
        location: 'São José dos Campos, SP',
        paymentMethod: 'Cartão Frota',
        status: 'completed',
        attachment: 'https://images.unsplash.com/photo-1625244515904-45370d069b1e?q=80&w=2600&auto=format&fit=crop',
        notes: 'Abastecimento completo para viagem SP -> RJ. Tanque cheio.'
    }

    const CATEGORY_COLORS: Record<string, string> = {
        amber: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
        blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
        slate: 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400',
        purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
    }

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-8">
            {/* Header with Hero Section */}
            <header className="relative bg-slate-900 pb-20 overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />

                {/* Navigation Bar */}
                <div className="relative z-10 p-4 flex justify-between items-center">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    >
                        <Icon name="arrow_back" />
                    </button>
                    <span className="text-white/80 text-sm font-medium tracking-wide uppercase">Detalhes</span>
                    <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                        <Icon name="share" />
                    </button>
                </div>

                {/* Amount Display */}
                <div className="relative z-10 px-6 pt-4 text-center">
                    <span className={cn(
                        "text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-3",
                        transaction.type === 'expense'
                            ? "bg-red-500/20 text-red-100 border border-red-500/30"
                            : "bg-emerald-500/20 text-emerald-100 border border-emerald-500/30"
                    )}>
                        {transaction.type === 'expense' ? 'Despesa' : 'Receita'}
                    </span>
                    <h1 className="text-4xl font-bold text-white mb-1">
                        {formatCurrency(transaction.amount)}
                    </h1>
                    <p className="text-slate-400 text-sm">
                        {transaction.date} às {transaction.time}
                    </p>
                </div>
            </header>

            <main className="flex-1 px-5 -mt-16 relative z-20 space-y-6">
                {/* Transaction Info Card */}
                <div className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-white/5 space-y-6">

                    {/* Driver & Vehicle */}
                    <div className="flex items-center gap-4 pb-6 border-b border-slate-100 dark:border-white/5">
                        <div className="size-14 rounded-full bg-slate-100 dark:bg-surface-dark overflow-hidden border-2 border-slate-100 dark:border-slate-800">
                            <img src={transaction.driverAvatar} alt={transaction.driverName} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg">{transaction.driverName}</h3>
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Icon name="local_shipping" className="text-base" />
                                <span>{transaction.plate}</span>
                            </div>
                        </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <span className="text-xs text-slate-400 uppercase font-bold">Categoria</span>
                            <div className="flex">
                                <span className={cn(
                                    "px-2.5 py-1 rounded-lg text-xs font-bold",
                                    CATEGORY_COLORS[transaction.categoryColor]
                                )}>
                                    {transaction.category}
                                </span>
                            </div>
                        </div>
                        <div className="space-y-1">
                            <span className="text-xs text-slate-400 uppercase font-bold">Método</span>
                            <p className="font-semibold text-slate-900 dark:text-white">{transaction.paymentMethod}</p>
                        </div>
                        <div className="space-y-1 col-span-2">
                            <span className="text-xs text-slate-400 uppercase font-bold">Localização</span>
                            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                                <Icon name="location_on" className="text-primary" />
                                <span className="font-medium">{transaction.location}</span>
                            </div>
                        </div>
                        <div className="space-y-1 col-span-2">
                            <span className="text-xs text-slate-400 uppercase font-bold">Descrição</span>
                            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                {transaction.description}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Attachment Section */}
                <div className="bg-white dark:bg-card-dark rounded-3xl p-0 shadow-xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-white/5 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 dark:border-white/5 flex justify-between items-center">
                        <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <Icon name="attach_file" className="text-primary" />
                            Comprovante
                        </h3>
                        <button className="text-xs font-bold text-primary hover:text-primary-400 uppercase tracking-wide">
                            Ver Original
                        </button>
                    </div>
                    <div className="aspect-video w-full bg-slate-100 dark:bg-black/20 relative group cursor-pointer">
                        <img
                            src={transaction.attachment}
                            alt="Comprovante"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                                <Icon name="zoom_in" className="text-2xl" />
                            </div>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-black/20">
                        <p className="text-xs text-slate-500 italic">
                            * Imagem enviada via WhatsApp em {transaction.date}
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-4">
                    <button className="py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2">
                        <Icon name="edit" />
                        Editar
                    </button>
                    <button className="py-3.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-bold text-sm hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center gap-2">
                        <Icon name="delete" />
                        Excluir
                    </button>
                </div>
            </main>
        </div>
    )
}
