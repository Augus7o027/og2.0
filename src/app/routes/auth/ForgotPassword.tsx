import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'

export default function ForgotPassword() {
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(false)
    const [isSent, setIsSent] = useState(false)
    const [email, setEmail] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        // Mock API call
        setTimeout(() => {
            setIsLoading(false)
            setIsSent(true)
        }, 1500)
    }

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[url('/grid-pattern.svg')] opacity-5 pointer-events-none" />

            <div className="w-full max-w-md relative z-10">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl mb-6 shadow-2xl shadow-black/50">
                        <Icon name="lock_reset" className="text-3xl text-primary" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                        Recuperar Senha
                    </h1>
                    <p className="text-slate-400">
                        {isSent
                            ? 'Verifique sua caixa de entrada'
                            : 'Digite seu e-mail para receber as instruções'
                        }
                    </p>
                </div>

                {isSent ? (
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl animate-fade-in text-center">
                        <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400">
                            <Icon name="mark_email_read" className="text-3xl" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">E-mail Enviado!</h3>
                        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                            Enviamos um link de recuperação para <strong>{email}</strong>.
                            Verifique também sua caixa de spam.
                        </p>
                        <button
                            onClick={() => navigate('/login')}
                            className="w-full bg-white text-slate-900 font-bold py-3.5 rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                        >
                            <Icon name="arrow_back" />
                            Voltar para Login
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
                        <div className="space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase ml-1">E-mail Profissional</label>
                                <div className="relative group">
                                    <div className="absolute inset-0 bg-primary/20 blur-md rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
                                    <div className="relative flex items-center bg-black/40 border border-white/10 rounded-xl overflow-hidden focus-within:border-primary/50 transition-colors">
                                        <div className="pl-4 text-slate-500">
                                            <Icon name="mail" />
                                        </div>
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full bg-transparent border-none text-white px-4 py-3.5 focus:ring-0 placeholder:text-slate-600"
                                            placeholder="seu@email.com"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-primary hover:bg-primary/90 text-slate-900 font-bold py-3.5 rounded-xl shadow-lg shadow-primary/20 transform active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin" />
                                        <span>Enviando...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Enviar Link</span>
                                        <Icon name="send" />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                )}

                <div className="mt-8 text-center">
                    <Link to="/login" className="text-sm font-medium text-slate-500 hover:text-white transition-colors flex items-center justify-center gap-2">
                        <Icon name="arrow_back" className="text-base" />
                        Cancelar e voltar
                    </Link>
                </div>
            </div>

            {/* Footer */}
            <div className="absolute bottom-6 text-center w-full">
                <p className="text-xs text-slate-600 font-medium">
                    &copy; 2024 O.G Logs System
                </p>
            </div>
        </div>
    )
}
