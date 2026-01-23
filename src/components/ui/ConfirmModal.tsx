import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

interface ConfirmModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    title: string
    description: string
    confirmText?: string
    cancelText?: string
    variant?: 'danger' | 'warning' | 'info'
}

export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    description,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    variant = 'danger'
}: ConfirmModalProps) {
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white dark:bg-card-dark rounded-3xl p-6 w-full max-w-sm shadow-2xl scale-100 animate-scale-in border border-white/10">
                <div className="flex flex-col items-center text-center">
                    <div className={cn(
                        "w-16 h-16 rounded-full flex items-center justify-center mb-4",
                        variant === 'danger' && "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400",
                        variant === 'warning' && "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400",
                        variant === 'info' && "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400",
                    )}>
                        <Icon
                            name={variant === 'danger' ? 'warning' : variant === 'warning' ? 'error_outline' : 'info'}
                            className="text-3xl"
                        />
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                        {title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                        {description}
                    </p>

                    <div className="flex gap-3 w-full">
                        <button
                            onClick={onClose}
                            className="flex-1 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700/80 transition-colors"
                        >
                            {cancelText}
                        </button>
                        <button
                            onClick={() => {
                                onConfirm()
                                onClose()
                            }}
                            className={cn(
                                "flex-1 py-3 rounded-xl font-bold text-sm text-white shadow-lg transition-transform active:scale-95",
                                variant === 'danger' && "bg-red-500 hover:bg-red-600 shadow-red-500/30",
                                variant === 'warning' && "bg-amber-500 hover:bg-amber-600 shadow-amber-500/30",
                                variant === 'info' && "bg-blue-500 hover:bg-blue-600 shadow-blue-500/30",
                            )}
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
