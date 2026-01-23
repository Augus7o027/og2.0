import { Link } from 'react-router-dom'
import { Plus, ClipboardList, Clock, CheckCircle, AlertCircle } from 'lucide-react'

type ChecklistStatus = 'active' | 'completed' | 'pending'

interface Checklist {
    id: string
    title: string
    description: string
    type: 'recurring' | 'single'
    status: ChecklistStatus
    assignedTo: number
    completedCount: number
    totalCount: number
    lastRun?: string
}

const MOCK_CHECKLISTS: Checklist[] = [
    {
        id: '1',
        title: 'Checklist Pré-Viagem',
        description: 'Verificação diária antes de iniciar rota',
        type: 'recurring',
        status: 'active',
        assignedTo: 12,
        completedCount: 8,
        totalCount: 12,
        lastRun: 'Hoje, 08:00',
    },
    {
        id: '2',
        title: 'Inspeção Semanal de Pneus',
        description: 'Verificar calibragem e desgaste',
        type: 'recurring',
        status: 'pending',
        assignedTo: 12,
        completedCount: 0,
        totalCount: 12,
        lastRun: 'Há 7 dias',
    },
    {
        id: '3',
        title: 'Revisão - Caminhão ABC-1234',
        description: 'Levar para oficina X',
        type: 'single',
        status: 'completed',
        assignedTo: 1,
        completedCount: 1,
        totalCount: 1,
        lastRun: 'Ontem, 15:00',
    },
]

const STATUS_CONFIG = {
    active: { label: 'Em Andamento', class: 'badge-primary', icon: Clock },
    pending: { label: 'Pendente', class: 'badge-warning', icon: AlertCircle },
    completed: { label: 'Concluído', class: 'badge-success', icon: CheckCircle },
}

export default function ChecklistList() {
    return (
        <div className="flex flex-col min-h-full">
            {/* Stats Summary */}
            <div className="px-5 pb-4">
                <div className="grid grid-cols-3 gap-3">
                    <div className="card p-3 text-center">
                        <p className="text-2xl font-bold text-primary">3</p>
                        <p className="text-[10px] text-slate-500 uppercase">Ativos</p>
                    </div>
                    <div className="card p-3 text-center">
                        <p className="text-2xl font-bold text-warning">1</p>
                        <p className="text-[10px] text-slate-500 uppercase">Pendentes</p>
                    </div>
                    <div className="card p-3 text-center">
                        <p className="text-2xl font-bold text-success">15</p>
                        <p className="text-[10px] text-slate-500 uppercase">Concluídos</p>
                    </div>
                </div>
            </div>

            {/* Checklist List */}
            <div className="flex-1 px-5 space-y-3 pb-32">
                {MOCK_CHECKLISTS.map((checklist) => {
                    const statusConfig = STATUS_CONFIG[checklist.status]
                    const StatusIcon = statusConfig.icon
                    const progress = (checklist.completedCount / checklist.totalCount) * 100

                    return (
                        <div key={checklist.id} className="card p-4 space-y-3">
                            <div className="flex justify-between items-start">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                                        <ClipboardList className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                                            {checklist.title}
                                        </h3>
                                        <p className="text-xs text-slate-500 mt-0.5">{checklist.description}</p>
                                    </div>
                                </div>
                                <span className={statusConfig.class}>
                                    <StatusIcon className="w-3 h-3 inline mr-1" />
                                    {statusConfig.label}
                                </span>
                            </div>

                            {/* Progress */}
                            {checklist.status !== 'completed' && (
                                <div>
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-slate-500">Progresso</span>
                                        <span className="font-medium text-slate-700 dark:text-slate-300">
                                            {checklist.completedCount}/{checklist.totalCount}
                                        </span>
                                    </div>
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                                        <div
                                            className="bg-primary h-full transition-all duration-500"
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Footer */}
                            <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-slate-700">
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <span
                                        className={`px-2 py-0.5 rounded-full ${checklist.type === 'recurring'
                                                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                                            }`}
                                    >
                                        {checklist.type === 'recurring' ? 'Recorrente' : 'Único'}
                                    </span>
                                    <span>• {checklist.assignedTo} motoristas</span>
                                </div>
                                <span className="text-[10px] text-slate-400">{checklist.lastRun}</span>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* FAB */}
            <Link to="/checklists/new" className="fab">
                <Plus className="w-7 h-7" />
            </Link>
        </div>
    )
}
