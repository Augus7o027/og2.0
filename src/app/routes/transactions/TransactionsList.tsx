import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn, formatCurrency } from '@/lib/utils'
import { useAuthStore } from '@/stores/auth.store'
import { supabase } from '@/lib/supabase'

type TransactionType = 'expense' | 'income'

interface Transaction {
    id: string
    driverName: string
    driverAvatar?: string
    plate: string
    description: string
    category: string
    categoryColor: string
    amount: number
    type: TransactionType
    date: string
    time: string
}

const CATEGORY_COLORS: Record<string, string> = {
    fuel: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400', // Mapped from 'fuel'
    food: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
    maintenance: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
    toll: 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400',
    other: 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400',
}

function groupByDate(transactions: Transaction[]): Record<string, Transaction[]> {
    return transactions.reduce((acc, transaction) => {
        const date = transaction.date
        if (!acc[date]) {
            acc[date] = []
        }
        acc[date].push(transaction)
        return acc
    }, {} as Record<string, Transaction[]>)
}

export default function TransactionsList() {
    const navigate = useNavigate()
    const [searchQuery, setSearchQuery] = useState('')
    const { user } = useAuthStore()
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [loading, setLoading] = useState(true)

    const initials = user?.name?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'MO'

    useEffect(() => {
        fetchTransactions()
    }, [])

    const fetchTransactions = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('transactions')
                .select(`
                    id, amount, category, description, type, created_at, date,
                    driver:driver_id (
                        full_name,
                        phone
                    )
                `)
                .order('date', { ascending: false })
                .limit(50)

            if (data) {
                const formatted: Transaction[] = data.map((t: any) => ({
                    id: t.id,
                    driverName: t.driver?.full_name || 'Desconhecido',
                    driverAvatar: undefined,
                    plate: '', // Plate is in profiles but might not be fetched or populated yet
                    description: t.description || 'Sem descrição',
                    category: t.category,
                    categoryColor: t.category || 'other',
                    amount: t.amount,
                    type: t.amount < 0 ? 'expense' : 'income', // Or rely on type column
                    date: new Date(t.date || t.created_at).toLocaleDateString('pt-BR'),
                    time: new Date(t.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
                }))
                setTransactions(formatted)
            }
        } catch (error) {
            console.error('Error fetching transactions', error)
        } finally {
            setLoading(false)
        }
    }

    const filteredTransactions = transactions.filter(
        (t) => {
            if (user?.role === 'driver' && t.driverName !== user.name) {
                return false
            }
            return t.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                t.description.toLowerCase().includes(searchQuery.toLowerCase())
        }
    )

    const groupedTransactions = groupByDate(filteredTransactions)

    return (
        <div className="flex flex-col min-h-full">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-white/5 px-4 pt-4 pb-2">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Lista de Lançamentos</h1>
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

                {/* Search and Filter */}
                <div className="flex gap-2 pb-2">
                    <div className="relative flex-1">
                        <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
                        <input
                            type="text"
                            placeholder="Buscar por motorista..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-card-dark border-none rounded-xl focus:ring-2 focus:ring-primary text-sm text-slate-900 dark:text-white placeholder:text-slate-500"
                        />
                    </div>
                    <button onClick={fetchTransactions} className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-card-dark rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 transition-colors text-slate-700 dark:text-slate-300">
                        <Icon name="refresh" className="text-xl" />
                    </button>
                </div>
            </header>

            {/* Transaction List */}
            <main className="p-4 space-y-4 pb-32">
                {loading && <p className="text-center text-slate-500">Carregando lançamentos...</p>}

                {!loading && Object.entries(groupedTransactions).map(([date, transactions], groupIndex) => (
                    <div key={date}>
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                                {date}
                            </h2>
                            <span className="text-xs font-medium text-slate-400">
                                {transactions.length} lançamento{transactions.length > 1 ? 's' : ''}
                            </span>
                        </div>
                        {transactions.map((transaction, index) => (
                            <div
                                key={transaction.id}
                                onClick={() => navigate(`/transactions/${transaction.id}`)}
                                className={cn(
                                    'bg-white dark:bg-card-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 space-y-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 transition-colors',
                                    groupIndex > 0 && index === 0 ? 'mt-4' : index > 0 ? 'mt-3' : ''
                                )}
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
                                            <Icon name="person" className="text-slate-500" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm">{transaction.driverName}</p>
                                            {transaction.plate && <p className="text-[10px] font-mono bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-400 inline-block">{transaction.plate}</p>}
                                        </div>
                                    </div>
                                    <span
                                        className={cn(
                                            'px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border',
                                            transaction.amount < 0 || transaction.type === 'expense'
                                                ? 'bg-danger/10 text-danger border-danger/20'
                                                : 'bg-success/10 text-success border-success/20'
                                        )}
                                    >
                                        {transaction.category}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-1">
                                        {transaction.description}
                                    </p>
                                </div>
                                <div className="pt-3 border-t border-slate-50 dark:border-slate-700 flex justify-between items-end">
                                    <span className="text-[10px] text-slate-400">
                                        {transaction.time}
                                    </span>
                                    <span
                                        className={cn(
                                            'text-lg font-bold',
                                            transaction.amount < 0 || transaction.type === 'expense' ? 'text-danger' : 'text-success'
                                        )}
                                    >
                                        {formatCurrency(transaction.amount)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                ))}

                {!loading && filteredTransactions.length === 0 && (
                    <div className="text-center py-12">
                        <Icon name="receipt_long" className="text-5xl text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                        <p className="text-slate-500 dark:text-slate-400">Nenhum lançamento encontrado</p>
                    </div>
                )}
            </main>
            {/* FAB */}
            <button
                onClick={() => navigate('/transactions/new')}
                className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-slate-900 rounded-full shadow-lg shadow-primary/20 flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40"
            >
                <Icon name="add" className="text-3xl font-bold" />
            </button>
        </div>
    )
}
