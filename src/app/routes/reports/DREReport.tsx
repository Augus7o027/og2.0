import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn, formatCurrency } from '@/lib/utils'

export default function DREReport() {
    const navigate = useNavigate()
    const [period, setPeriod] = useState('monthly') // monthly, annual

    // Mock DRE Data
    const data = {
        revenue: {
            freights: 125000,
            other: 5000,
            total: 130000
        },
        costs: {
            fuel: 45000,
            maintenance: 12000,
            drivers: 25000,
            tolls: 8000,
            total: 90000
        },
        expenses: {
            admin: 15000,
            taxes: 8000,
            marketing: 2000,
            total: 25000
        }
    }

    const grossProfit = data.revenue.total - data.costs.total
    const netProfit = grossProfit - data.expenses.total
    const margin = (netProfit / data.revenue.total) * 100

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-8">
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors">
                            <Icon name="arrow_back" />
                        </button>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">DRE Consolidada</h1>
                    </div>
                    <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors">
                        <Icon name="download" />
                    </button>
                </div>

                <div className="flex p-1 bg-slate-100 dark:bg-surface-dark rounded-xl mb-2">
                    <button
                        onClick={() => setPeriod('monthly')}
                        className={cn(
                            "flex-1 py-1.5 text-xs font-bold rounded-lg transition-all",
                            period === 'monthly'
                                ? "bg-white dark:bg-card-dark text-slate-900 dark:text-white shadow-sm"
                                : "text-slate-500"
                        )}
                    >
                        Mensal
                    </button>
                    <button
                        onClick={() => setPeriod('annual')}
                        className={cn(
                            "flex-1 py-1.5 text-xs font-bold rounded-lg transition-all",
                            period === 'annual'
                                ? "bg-white dark:bg-card-dark text-slate-900 dark:text-white shadow-sm"
                                : "text-slate-500"
                        )}
                    >
                        Anual
                    </button>
                </div>
            </header>

            <main className="p-4 space-y-6">
                {/* Summary Card */}
                <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-32 bg-primary/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10">
                        <span className="text-sm text-slate-400 font-medium block mb-1">Lucro Líquido ({period === 'monthly' ? 'Outubro' : '2023'})</span>
                        <h2 className={cn(
                            "text-4xl font-bold mb-4",
                            netProfit >= 0 ? "text-emerald-400" : "text-red-400"
                        )}>
                            {formatCurrency(netProfit)}
                        </h2>

                        <div className="flex gap-4">
                            <div className="flex-1 bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                                <span className="text-xs text-slate-300 block mb-1">Margem</span>
                                <span className="font-bold text-lg">{margin.toFixed(1)}%</span>
                            </div>
                            <div className="flex-1 bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                                <span className="text-xs text-slate-300 block mb-1">EBITDA</span>
                                <span className="font-bold text-lg">{formatCurrency(netProfit + 2000)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* DRE Definition */}
                <div className="space-y-4">
                    {/* Revenue */}
                    <div className="bg-white dark:bg-card-dark rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-white/5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <div className="w-1 h-4 bg-emerald-500 rounded-full" />
                                Receita Bruta
                            </h3>
                            <span className="font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(data.revenue.total)}</span>
                        </div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Fretes</span>
                                <span>{formatCurrency(data.revenue.freights)}</span>
                            </div>
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Outras Receitas</span>
                                <span>{formatCurrency(data.revenue.other)}</span>
                            </div>
                        </div>
                    </div>

                    {/* (-) Costs */}
                    <div className="bg-white dark:bg-card-dark rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-white/5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <div className="w-1 h-4 bg-red-500 rounded-full" />
                                (-) Custos Variáveis
                            </h3>
                            <span className="font-bold text-red-600 dark:text-red-400">- {formatCurrency(data.costs.total)}</span>
                        </div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Combustível</span>
                                <span>{formatCurrency(data.costs.fuel)}</span>
                            </div>
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Manutenção</span>
                                <span>{formatCurrency(data.costs.maintenance)}</span>
                            </div>
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Comissões/Motoristas</span>
                                <span>{formatCurrency(data.costs.drivers)}</span>
                            </div>
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Pedágios</span>
                                <span>{formatCurrency(data.costs.tolls)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Result 1 (Gross Profit) */}
                    <div className="px-4 py-2 flex justify-between items-center bg-slate-100 dark:bg-surface-dark rounded-xl">
                        <span className="font-bold text-slate-600 dark:text-slate-300 text-sm uppercase">Lucro Bruto</span>
                        <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(grossProfit)}</span>
                    </div>

                    {/* (-) Expenses */}
                    <div className="bg-white dark:bg-card-dark rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-white/5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <div className="w-1 h-4 bg-amber-500 rounded-full" />
                                (-) Despesas Fixas
                            </h3>
                            <span className="font-bold text-red-600 dark:text-red-400">- {formatCurrency(data.expenses.total)}</span>
                        </div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Administrativo</span>
                                <span>{formatCurrency(data.expenses.admin)}</span>
                            </div>
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Impostos</span>
                                <span>{formatCurrency(data.expenses.taxes)}</span>
                            </div>
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Marketing</span>
                                <span>{formatCurrency(data.expenses.marketing)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Result 2 (Net Profit) */}
                    <div className="px-4 py-3 flex justify-between items-center bg-emerald-100 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
                        <span className="font-bold text-emerald-800 dark:text-emerald-400 text-sm uppercase">Resultado Líquido</span>
                        <span className="font-bold text-emerald-800 dark:text-emerald-400 text-lg">{formatCurrency(netProfit)}</span>
                    </div>

                </div>
            </main>
        </div>
    )
}
