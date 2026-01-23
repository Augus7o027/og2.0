import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'

export default function NewChecklist() {
    const navigate = useNavigate()

    return (
        <div className="flex flex-col min-h-screen bg-slate-950 font-sans">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md px-4 pt-4 pb-4 border-b border-white/5 flex items-center justify-between">
                <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-white transition-colors">
                    <Icon name="close" className="text-2xl" />
                </button>
                <h1 className="text-lg font-bold text-white">Novo Checklist</h1>
                <button className="text-primary font-bold text-sm">Salvar</button>
            </header>

            <main className="flex-1 p-4 space-y-6">
                {/* Vehicle Selection */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase ml-1">Veículo</label>
                    <select className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none appearance-none">
                        <option value="">Selecione o veículo...</option>
                        <option value="1">ABC-1234 • Volvo FH</option>
                        <option value="2">XYZ-5678 • Scania R450</option>
                    </select>
                </div>

                {/* Checklist Categories */}
                <div className="space-y-6">
                    {/* Pneus */}
                    <section className="bg-slate-900/50 rounded-2xl p-4 border border-white/5">
                        <h3 className="text-primary font-bold mb-4 flex items-center gap-2">
                            <Icon name="tire_repair" />
                            Pneus
                        </h3>
                        <div className="space-y-4">
                            {['Pneu Dianteiro Esq.', 'Pneu Dianteiro Dir.', 'Tração', 'Estepe'].map((item, i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <span className="text-sm text-slate-300">{item}</span>
                                    <div className="flex bg-slate-800 rounded-lg p-1">
                                        <button className="p-2 rounded hover:bg-emerald-500/20 text-slate-500 hover:text-emerald-500 transition-colors">
                                            <Icon name="check" />
                                        </button>
                                        <button className="p-2 rounded hover:bg-red-500/20 text-slate-500 hover:text-red-500 transition-colors">
                                            <Icon name="close" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Luzes */}
                    <section className="bg-slate-900/50 rounded-2xl p-4 border border-white/5">
                        <h3 className="text-primary font-bold mb-4 flex items-center gap-2">
                            <Icon name="lightbulb" />
                            Luzes e Sinalização
                        </h3>
                        <div className="space-y-4">
                            {['Farol Alto/Baixo', 'Setas', 'Luz de Freio', 'Luz de Ré'].map((item, i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <span className="text-sm text-slate-300">{item}</span>
                                    <div className="flex bg-slate-800 rounded-lg p-1">
                                        <button className="p-2 rounded hover:bg-emerald-500/20 text-slate-500 hover:text-emerald-500 transition-colors">
                                            <Icon name="check" />
                                        </button>
                                        <button className="p-2 rounded hover:bg-red-500/20 text-slate-500 hover:text-red-500 transition-colors">
                                            <Icon name="close" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Photos */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase ml-1">Fotos / Evidências</label>
                    <button className="w-full h-32 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center text-slate-500 hover:bg-white/5 transition-colors gap-2">
                        <Icon name="add_a_photo" className="text-2xl" />
                        <span className="text-sm">Adicionar Foto</span>
                    </button>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase ml-1">Observações Gerais</label>
                    <textarea
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none min-h-[100px]"
                        placeholder="Digite aqui qualquer observação adicional..."
                    />
                </div>
            </main>
        </div>
    )
}
