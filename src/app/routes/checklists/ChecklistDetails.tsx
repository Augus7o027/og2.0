import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

export default function ChecklistDetails() {
    const navigate = useNavigate()
    // const { id } = useParams()

    // Mock Data
    const checklist = {
        id: '1',
        title: 'Vistoria Semanal',
        date: '12 de Outubro, 2023 - 08:30',
        vehicle: 'VOLVO FH 540',
        plate: 'ABC-1234',
        driver: 'Carlos Oliveira',
        status: 'completed',
        score: 98,
        items: [
            { category: 'Pneus', name: 'Calibragem Dianteira', status: 'ok' },
            { category: 'Pneus', name: 'Calibragem Traseira', status: 'ok' },
            { category: 'Pneus', name: 'Estado dos Pneus', status: 'ok' },
            { category: 'Luzes', name: 'Farol Baixo/Alto', status: 'ok' },
            { category: 'Luzes', name: 'Setas', status: 'ok' },
            { category: 'Luzes', name: 'Luz de Freio', status: 'issue', note: 'Lâmpada direita queimada' },
            { category: 'Mecânica', name: 'Nível de Óleo', status: 'ok' },
            { category: 'Mecânica', name: 'Água do Radiador', status: 'ok' },
            { category: 'Documentos', name: 'CRLV', status: 'ok' },
            { category: 'Documentos', name: 'ANTT', status: 'ok' },
        ],
        photos: [
            'https://images.unsplash.com/photo-1605218427306-0296d21f9b15?w=500&auto=format&fit=crop&q=60',
            'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&auto=format&fit=crop&q=60'
        ]
    }

    return (
        <div className="flex flex-col min-h-screen pb-8 bg-background-light dark:bg-background-dark">
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center justify-between mb-2">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors">
                        <Icon name="arrow_back" />
                    </button>
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Detalhes do Checklist</span>
                    <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors">
                        <Icon name="share" />
                    </button>
                </div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white px-2">{checklist.title}</h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm px-2 mb-2">{checklist.date}</p>
            </header>

            <main className="p-4 space-y-6">
                {/* Score Card */}
                <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden flex items-center justify-between">
                    <div className="absolute top-0 right-0 p-32 bg-emerald-500/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />

                    <div className="relative z-10">
                        <span className="text-slate-400 text-xs font-bold uppercase block mb-1">Nota Geral</span>
                        <div className="text-4xl font-bold text-emerald-400">{checklist.score}%</div>
                        <span className="text-slate-400 text-xs">Aprovado com ressalvas</span>
                    </div>

                    <div className="relative z-10 text-right">
                        <div className="flex items-center gap-2 justify-end mb-1">
                            <span className="font-bold">{checklist.vehicle}</span>
                            <Icon name="local_shipping" className="text-slate-400" />
                        </div>
                        <span className="text-sm text-slate-400 block">{checklist.plate}</span>
                        <div className="mt-2 flex items-center gap-2 justify-end">
                            <div className="size-6 rounded-full bg-slate-700 overflow-hidden">
                                <Icon name="person" className="text-sm" />
                            </div>
                            <span className="text-sm font-medium">{checklist.driver}</span>
                        </div>
                    </div>
                </div>

                {/* Issues Summary if any */}
                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-2xl p-4 flex gap-4 items-start">
                    <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg text-amber-600 dark:text-amber-400 shrink-0">
                        <Icon name="warning" />
                    </div>
                    <div>
                        <h3 className="font-bold text-amber-800 dark:text-amber-400 text-sm mb-1">Ressalvas Encontradas</h3>
                        <p className="text-xs text-amber-700 dark:text-amber-500/80 leading-relaxed">
                            Foram identificados 1 item com problema que precisa de atenção. Verifique o relatório abaixo.
                        </p>
                    </div>
                </div>

                {/* Evidence Photos */}
                <div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                        <Icon name="photo_camera" className="text-primary" />
                        Evidências
                    </h3>
                    <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                        {checklist.photos.map((photo, i) => (
                            <div key={i} className="size-24 shrink-0 rounded-xl overflow-hidden bg-slate-100 relative group">
                                <img src={photo} className="w-full h-full object-cover" alt="" />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                    <Icon name="zoom_in" className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Checklist Items */}
                <div className="space-y-6">
                    <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Icon name="checklist" className="text-primary" />
                        Itens Inspecionados
                    </h3>

                    <div className="bg-white dark:bg-card-dark rounded-2xl border border-slate-100 dark:border-white/5 divide-y divide-slate-100 dark:divide-white/5">
                        {checklist.items.map((item, i) => (
                            <div key={i} className="p-4 flex items-start gap-3">
                                <div className={cn(
                                    "mt-0.5 p-1 rounded-full",
                                    item.status === 'ok' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400" : "bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                                )}>
                                    <Icon name={item.status === 'ok' ? 'check' : 'close'} className="text-xs font-bold" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between">
                                        <span className="text-sm font-medium text-slate-900 dark:text-white">{item.name}</span>
                                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{item.category}</span>
                                    </div>
                                    {item.note && (
                                        <p className="text-xs text-red-500 mt-1 bg-red-50 dark:bg-red-900/10 p-2 rounded-lg inline-block">
                                            Obs: {item.note}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    )
}
