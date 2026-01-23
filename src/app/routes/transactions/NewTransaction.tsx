import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

export default function NewTransaction() {
    const navigate = useNavigate()
    const [type, setType] = useState<'expense' | 'income'>('expense')

    return (
        <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-background-dark pb-8">
            {/* Header */}
            <header className="bg-white dark:bg-card-dark border-b border-slate-200 dark:border-white/5 sticky top-0 z-30">
                <div className="px-4 py-4 flex items-center justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors"
                    >
                        <Icon name="close" />
                    </button>
                    <h1 className="text-lg font-bold text-slate-900 dark:text-white">Novo Lançamento</h1>
                    <button className="text-primary font-bold text-sm">Salvar</button>
                </div>

                {/* Type Selector */}
                <div className="px-4 pb-4">
                    <div className="flex bg-slate-100 dark:bg-surface-dark p-1 rounded-xl">
                        <button
                            onClick={() => setType('expense')}
                            className={cn(
                                "flex-1 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2",
                                type === 'expense'
                                    ? "bg-white dark:bg-card-dark text-danger shadow-sm"
                                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                            )}
                        >
                            <Icon name="arrow_downward" className={type === 'expense' ? "text-danger" : ""} />
                            Despesa
                        </button>
                        <button
                            onClick={() => setType('income')}
                            className={cn(
                                "flex-1 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2",
                                type === 'income'
                                    ? "bg-white dark:bg-card-dark text-success shadow-sm"
                                    : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                            )}
                        >
                            <Icon name="arrow_upward" className={type === 'income' ? "text-success" : ""} />
                            Receita
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-1 p-4 space-y-6 max-w-lg mx-auto w-full">

                {/* Amount Input */}
                <div className="bg-white dark:bg-card-dark rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-white/5 text-center">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Valor Total</label>
                    <div className="relative inline-block">
                        <span className="text-2xl font-bold text-slate-400 absolute top-1/2 -translate-y-1/2 -left-8">R$</span>
                        <input
                            type="number"
                            placeholder="0,00"
                            className={cn(
                                "text-4xl font-bold bg-transparent border-none outline-none text-center w-48 placeholder:text-slate-300 dark:placeholder:text-slate-600",
                                type === 'expense' ? "text-danger" : "text-success"
                            )}
                        />
                    </div>
                </div>

                {/* Main Form */}
                <div className="bg-white dark:bg-card-dark rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-white/5 space-y-4">

                    {/* Description */}
                    <div>
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase ml-1 mb-1 block">Descrição</label>
                        <input
                            type="text"
                            placeholder="Ex: Abastecimento de Diesel"
                            className="w-full bg-slate-50 dark:bg-surface-dark border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase ml-1 mb-1 block">Categoria</label>
                        <select className="w-full bg-slate-50 dark:bg-surface-dark border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all appearance-none cursor-pointer">
                            <option value="">Selecione...</option>
                            <option value="fuel">Combustível</option>
                            <option value="maintenance">Manutenção</option>
                            <option value="freight">Frete</option>
                            <option value="toll">Pedágio</option>
                            <option value="food">Alimentação</option>
                        </select>
                    </div>

                    {/* Date & Time */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase ml-1 mb-1 block">Data</label>
                            <input
                                type="date"
                                className="w-full bg-slate-50 dark:bg-surface-dark border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase ml-1 mb-1 block">Hora</label>
                            <input
                                type="time"
                                className="w-full bg-slate-50 dark:bg-surface-dark border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                            />
                        </div>
                    </div>
                </div>

                {/* Driver / Vehicle Link */}
                <div className="bg-white dark:bg-card-dark rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-white/5 space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Icon name="link" className="text-primary" />
                        Vincular (Opcional)
                    </h3>

                    {/* Driver */}
                    <div>
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase ml-1 mb-1 block">Motorista</label>
                        <select className="w-full bg-slate-50 dark:bg-surface-dark border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all appearance-none cursor-pointer">
                            <option value="">Sem vínculo</option>
                            <option value="1">Carlos Oliveira</option>
                            <option value="2">João Souza</option>
                        </select>
                    </div>

                    {/* Vehicle */}
                    <div>
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase ml-1 mb-1 block">Veículo</label>
                        <select className="w-full bg-slate-50 dark:bg-surface-dark border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none transition-all appearance-none cursor-pointer">
                            <option value="">Sem vínculo</option>
                            <option value="1">ABC-1234 (Volvo)</option>
                            <option value="2">XYZ-5678 (Scania)</option>
                        </select>
                    </div>
                </div>

                {/* Attachments */}
                <button className="w-full border-2 border-dashed border-slate-300 dark:border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center gap-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <Icon name="attach_file" className="text-2xl" />
                    <span className="font-medium text-sm">Anexar Comprovante / Nota Fiscal</span>
                </button>

            </main>
        </div>
    )
}
