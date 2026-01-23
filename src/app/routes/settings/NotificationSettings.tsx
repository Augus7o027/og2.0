import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

export default function NotificationSettings() {
    const navigate = useNavigate()
    const [settings, setSettings] = useState({
        email_alerts: true,
        push_notifications: true,
        whatsapp_daily: false,
        whatsapp_alerts: true,
        sms_critical: true,
    })

    const toggle = (key: keyof typeof settings) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }))
    }

    return (
        <div className="flex flex-col min-h-screen pb-24">
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center gap-3 mb-2">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors">
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Notificações</h1>
                </div>
            </header>

            <main className="p-4 space-y-6">
                <section>
                    <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 px-1">
                        Canais de Alerta
                    </h2>
                    <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-white/5">
                        <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="size-10 rounded-xl bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                    <Icon name="mail" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 dark:text-white">Email</h3>
                                    <p className="text-xs text-slate-500">Resumos semanais e alertas</p>
                                </div>
                            </div>
                            <button
                                onClick={() => toggle('email_alerts')}
                                className={cn(
                                    "w-12 h-6 rounded-full transition-colors relative",
                                    settings.email_alerts ? "bg-primary" : "bg-slate-200 dark:bg-slate-700"
                                )}
                            >
                                <span className={cn(
                                    "absolute top-1 left-1 bg-white rounded-full size-4 transition-transform shadow-sm",
                                    settings.email_alerts ? "translate-x-6" : "translate-x-0"
                                )} />
                            </button>
                        </div>

                        <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="size-10 rounded-xl bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                                    <Icon name="notifications_active" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 dark:text-white">Push</h3>
                                    <p className="text-xs text-slate-500">Notificações no app</p>
                                </div>
                            </div>
                            <button
                                onClick={() => toggle('push_notifications')}
                                className={cn(
                                    "w-12 h-6 rounded-full transition-colors relative",
                                    settings.push_notifications ? "bg-primary" : "bg-slate-200 dark:bg-slate-700"
                                )}
                            >
                                <span className={cn(
                                    "absolute top-1 left-1 bg-white rounded-full size-4 transition-transform shadow-sm",
                                    settings.push_notifications ? "translate-x-6" : "translate-x-0"
                                )} />
                            </button>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 px-1">
                        WhatsApp & SMS
                    </h2>
                    <div className="bg-white dark:bg-card-dark rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-white/5">
                        <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="size-10 rounded-xl bg-green-100 dark:bg-green-900/20 flex items-center justify-center text-green-600 dark:text-green-400">
                                    <Icon name="chat" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 dark:text-white">Alertas Urgentes (WhatsApp)</h3>
                                    <p className="text-xs text-slate-500">Avisos imediatos de segurança</p>
                                </div>
                            </div>
                            <button
                                onClick={() => toggle('whatsapp_alerts')}
                                className={cn(
                                    "w-12 h-6 rounded-full transition-colors relative",
                                    settings.whatsapp_alerts ? "bg-primary" : "bg-slate-200 dark:bg-slate-700"
                                )}
                            >
                                <span className={cn(
                                    "absolute top-1 left-1 bg-white rounded-full size-4 transition-transform shadow-sm",
                                    settings.whatsapp_alerts ? "translate-x-6" : "translate-x-0"
                                )} />
                            </button>
                        </div>
                        <div className="flex items-center justify-between p-4">
                            <div className="flex items-center gap-3">
                                <div className="size-10 rounded-xl bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center text-amber-600 dark:text-amber-400">
                                    <Icon name="sms" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 dark:text-white">SMS Crítico</h3>
                                    <p className="text-xs text-slate-500">Backup quando sem internet</p>
                                </div>
                            </div>
                            <button
                                onClick={() => toggle('sms_critical')}
                                className={cn(
                                    "w-12 h-6 rounded-full transition-colors relative",
                                    settings.sms_critical ? "bg-primary" : "bg-slate-200 dark:bg-slate-700"
                                )}
                            >
                                <span className={cn(
                                    "absolute top-1 left-1 bg-white rounded-full size-4 transition-transform shadow-sm",
                                    settings.sms_critical ? "translate-x-6" : "translate-x-0"
                                )} />
                            </button>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}
