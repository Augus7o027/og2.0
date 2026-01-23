import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'

export default function NewDriver() {
    const navigate = useNavigate()

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-8">
            {/* Header with Background Image Effect */}
            <header className="relative h-56 bg-slate-900 rounded-b-[2.5rem] overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />

                {/* Navigation Bar */}
                <div className="absolute top-0 left-0 right-0 pt-12 px-4 flex justify-between items-center z-10">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    >
                        <Icon name="arrow_back" />
                    </button>
                    <span className="text-white/80 text-sm font-medium tracking-wide uppercase">Cadastro</span>
                    <div className="w-10 h-10" /> {/* Spacer */}
                </div>

                {/* Title */}
                <div className="absolute bottom-8 left-6 right-6 z-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-primary rounded-lg text-slate-900">
                            <Icon name="person_add" className="text-xl" />
                        </div>
                        <span className="text-primary font-bold tracking-wider text-xs uppercase">Novo Motorista</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white leading-tight">Adicionar Colaborador</h1>
                </div>
            </header>

            <main className="flex-1 px-5 -mt-8 relative z-20 space-y-6">
                <form className="space-y-8">
                    {/* Personal Data Section */}
                    <section className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-white/5">
                        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Icon name="badge" className="text-primary" />
                            Dados Pessoais
                        </h2>

                        <div className="space-y-5">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Nome Completo</label>
                                <input
                                    type="text"
                                    className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all"
                                    placeholder="Ex: João da Silva"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 ml-1 uppercase">CPF</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all"
                                        placeholder="000.000.000-00"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Celular</label>
                                    <input
                                        type="tel"
                                        className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all"
                                        placeholder="(00) 00000-0000"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* CNH Section */}
                    <section className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-white/5">
                        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Icon name="directions_car" className="text-primary" />
                            Habilitação
                        </h2>

                        <div className="space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Nº Registro</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all"
                                        placeholder="00000000000"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Categoria</label>
                                    <select className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all appearance-none cursor-pointer">
                                        <option value="">Selecione</option>
                                        <option value="D">D</option>
                                        <option value="E">E</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 ml-1 uppercase">Validade</label>
                                <input
                                    type="date"
                                    className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl px-4 py-3.5 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-primary transition-all"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Submit Button */}
                    <button className="w-full bg-primary hover:bg-primary/90 text-slate-900 font-black text-lg py-4 rounded-2xl shadow-lg shadow-primary/25 transform active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                        <Icon name="check_circle" className="text-xl" />
                        CADASTRAR MOTORISTA
                    </button>

                    <p className="text-center text-xs text-slate-400 font-medium pb-4">
                        Ao cadastrar, o motorista receberá o acesso via SMS.
                    </p>
                </form>
            </main>
        </div>
    )
}
