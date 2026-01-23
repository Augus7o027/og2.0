import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

const MOCK_LOGS = [
    {
        id: '1',
        type: 'inbound',
        from: '5511999999999',
        name: 'Ricardo Silva',
        message: 'Bom dia! O caminhão já está carregado, iniciando viagem para SP.',
        status: 'delivered',
        timestamp: '10:42',
        date: 'Hoje',
    },
    {
        id: '2',
        type: 'outbound',
        to: '5511999999999',
        name: 'Bot O.G',
        message: 'Confirmado, Ricardo. Boa viagem! Não esqueça de lançar os custos de pedágio.',
        status: 'read',
        timestamp: '10:42',
        date: 'Hoje',
    },
    {
        id: '3',
        type: 'inbound',
        from: '5541888888888',
        name: 'Posto Estrela',
        message: 'Nota fiscal do abastecimento emitida com sucesso.',
        status: 'delivered',
        timestamp: 'Ontem',
        date: '23/10',
    },
    {
        id: '4',
        type: 'error',
        to: '5541888888888',
        name: 'Sistema',
        message: 'Falha ao enviar comprovante: Template não aprovado.',
        status: 'failed',
        timestamp: 'Ontem',
        date: '23/10',
    },
]

export default function MessageLogs() {
    const navigate = useNavigate()

    return (
        <div className="flex flex-col min-h-screen pb-24">
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center gap-3 mb-2">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10">
                        <Icon name="arrow_back" />
                    </button>
                    <h1 className="text-xl font-bold">Logs de Mensagens</h1>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {['Todos', 'Recebidas', 'Enviadas', 'Erros'].map((filter, i) => (
                        <button
                            key={filter}
                            className={cn(
                                "px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap",
                                i === 0 ? "bg-slate-900 dark:bg-white text-white dark:text-black" : "bg-slate-100 dark:bg-surface-dark text-slate-500 dark:text-slate-400"
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </header>

            <main className="p-4 space-y-3">
                {MOCK_LOGS.map((log) => (
                    <div key={log.id} className="bg-white dark:bg-card-dark p-4 rounded-2xl border border-slate-100 dark:border-white/5 shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                                <span className={cn(
                                    "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                                    log.type === 'inbound' ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                                        log.type === 'outbound' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                                            "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                )}>
                                    {log.type === 'inbound' ? 'Recebida' : log.type === 'outbound' ? 'Enviada' : 'Erro'}
                                </span>
                                <span className="text-xs text-slate-400 font-mono">
                                    {log.timestamp}
                                </span>
                            </div>

                            {log.status === 'read' && <Icon name="done_all" className="text-blue-500 text-sm" />}
                            {log.status === 'delivered' && <Icon name="done_all" className="text-slate-300 text-sm" />}
                            {log.status === 'failed' && <Icon name="error_outline" className="text-red-500 text-sm" />}
                        </div>

                        <div className="mb-2">
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                                {log.name}
                                <span className="text-slate-400 font-normal ml-1 text-xs">
                                    ({log.type === 'inbound' ? log.from : log.to})
                                </span>
                            </h4>
                        </div>

                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-surface-dark p-3 rounded-xl">
                            {log.message}
                        </p>
                    </div>
                ))}
            </main>
        </div>
    )
}
