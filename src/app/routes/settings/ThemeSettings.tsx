import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useState, useEffect } from 'react'

export default function ThemeSettings() {
    const navigate = useNavigate()
    const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system')

    // Simulate loading saved theme
    useEffect(() => {
        // In a real app, this would read from localStorage or context
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            // setTheme('dark')
        }
    }, [])

    const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
        setTheme(newTheme)
        // Apply theme logic:
        if (newTheme === 'dark') {
            document.documentElement.classList.add('dark')
        } else if (newTheme === 'light') {
            document.documentElement.classList.remove('dark')
        } else {
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                document.documentElement.classList.add('dark')
            } else {
                document.documentElement.classList.remove('dark')
            }
        }
    }

    return (
        <div className="flex flex-col min-h-screen pb-24">
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center gap-3 mb-2">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10">
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-xl font-bold">Aparência</h1>
                </div>
            </header>

            <main className="p-4 space-y-6">
                <section>
                    <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 px-1">
                        Tema do App
                    </h2>
                    <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-white/5">
                        {[
                            { id: 'light', label: 'Claro', icon: 'light_mode' },
                            { id: 'dark', label: 'Escuro', icon: 'dark_mode' },
                            { id: 'system', label: 'Sistema', icon: 'settings_brightness' },
                        ].map((item, index, arr) => (
                            <button
                                key={item.id}
                                onClick={() => handleThemeChange(item.id as any)}
                                className={`w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors ${index !== arr.length - 1 ? 'border-b border-slate-100 dark:border-white/5' : ''
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="size-10 rounded-xl bg-slate-100 dark:bg-surface-dark flex items-center justify-center text-slate-600 dark:text-slate-400">
                                        <Icon name={item.icon} />
                                    </div>
                                    <span className="font-semibold text-slate-900 dark:text-white">
                                        {item.label}
                                    </span>
                                </div>
                                {theme === item.id && (
                                    <Icon name="check" className="text-primary text-xl" />
                                )}
                            </button>
                        ))}
                    </div>
                </section>

                <p className="text-center text-xs text-slate-400 dark:text-slate-600 px-4">
                    O tema "Sistema" se adapta automaticamente às configurações do seu dispositivo.
                </p>
            </main>
        </div>
    )
}
