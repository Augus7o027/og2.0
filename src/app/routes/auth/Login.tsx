import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useAuthStore } from '@/stores/auth.store'

export default function Login() {
    const navigate = useNavigate()
    const { login } = useAuthStore()
    const [showPassword, setShowPassword] = useState(false)
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    })
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            await login(formData.email, formData.password)
            navigate('/')
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 flex flex-col">
            <header className="w-full py-12 flex flex-col items-center justify-center">
                <div className="bg-black px-6 py-2 rounded-lg border border-primary/20 shadow-lg shadow-primary/5">
                    <h1 className="text-2xl font-bold tracking-widest text-primary italic">OG 2.0</h1>
                </div>
                <div className="mt-8 text-center px-6">
                    <h2 className="text-2xl font-semibold mb-2">Bem-vindo</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                        Acesse sua conta para gerenciar sua frota
                    </p>
                </div>
            </header>

            <main className="flex-1 px-6 w-full max-w-md mx-auto">
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1.5">
                        <label
                            htmlFor="email"
                            className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1"
                        >
                            E-mail
                        </label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                                <Icon name="mail" className="text-[20px]" />
                            </div>
                            <input
                                id="email"
                                type="email"
                                required
                                className="block w-full pl-10 pr-3 py-3.5 bg-white dark:bg-card-dark border border-slate-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                placeholder="seu@email.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label
                            htmlFor="password"
                            className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1"
                        >
                            Senha
                        </label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                                <Icon name="lock" className="text-[20px]" />
                            </div>
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                required
                                className="block w-full pl-10 pr-12 py-3.5 bg-white dark:bg-card-dark border border-slate-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                            >
                                <Icon
                                    name={showPassword ? 'visibility_off' : 'visibility'}
                                    className="text-[20px]"
                                />
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <a href="#" className="text-sm font-medium text-primary hover:opacity-80 transition-opacity">
                            Esqueci minha senha
                        </a>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-black font-bold py-4 rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-70"
                    >
                        {loading ? 'ENTRANDO...' : 'ENTRAR'}
                        {!loading && <Icon name="arrow_forward" />}
                    </button>
                </form>

                <div className="mt-12 text-center">
                    <button className="p-4 rounded-full bg-slate-100 dark:bg-card-dark border border-slate-200 dark:border-white/10 hover:border-primary/50 transition-colors">
                        <Icon name="fingerprint" className="text-4xl text-slate-600 dark:text-slate-400" />
                    </button>
                    <p className="mt-3 text-xs text-slate-500 uppercase tracking-widest">
                        Biometria
                    </p>
                </div>
            </main>

            <footer className="p-8 text-center">
                <p className="text-xs text-slate-500 dark:text-slate-600">
                    © 2024 OG Transportes & Logística. Todos os direitos reservados.
                </p>
            </footer>
        </div>
    )
}
