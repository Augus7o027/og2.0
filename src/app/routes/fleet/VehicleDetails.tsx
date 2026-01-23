import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Icon from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

export default function VehicleDetails() {
    const navigate = useNavigate()
    // const { id } = useParams() // id is currently unused
    const [isLinkDriverModalOpen, setIsLinkDriverModalOpen] = useState(false)

    // Mock Data
    const vehicle = {
        id: '1',
        plate: 'ABC-1234',
        model: 'VOLVO FH 540',
        type: 'Caminhão',
        year: 2022,
        status: 'in_trip',
        currentDriver: 'Carlos Oliveira',
        mileage: 156000,
        nextMaintenance: '160.000 km',
        location: 'Rod. dos Bandeirantes, KM 45 - SP',
        fuelLevel: 75,
        avgConsumption: '2.8 km/l',
        trips: 45,
        docsValidity: '12/2024'
    }

    return (
        <div className="flex flex-col min-h-screen pb-8 bg-background-light dark:bg-background-dark">
            {/* Header */}
            <div className="relative bg-slate-900 pb-20 pt-8 px-4 overflow-hidden rounded-b-[40px] shadow-2xl">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                </div>

                <div className="relative z-10 flex items-center justify-between mb-6">
                    <button onClick={() => navigate(-1)} className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full text-white backdrop-blur-md transition-colors">
                        <Icon name="arrow_back" />
                    </button>
                    <div className="flex gap-2">
                        <button className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full text-white backdrop-blur-md transition-colors">
                            <Icon name="edit" />
                        </button>
                        <button className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full text-white backdrop-blur-md transition-colors">
                            <Icon name="more_vert" />
                        </button>
                    </div>
                </div>

                <div className="relative z-10 text-center">
                    <div className="inline-flex items-center justify-center p-4 bg-white/10 rounded-2xl mb-4 backdrop-blur-md border border-white/10">
                        <Icon name="local_shipping" className="text-4xl text-primary" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-1">{vehicle.plate}</h1>
                    <p className="text-slate-400 text-lg">{vehicle.model}</p>

                    <div className={cn(
                        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mt-4",
                        vehicle.status === 'in_trip' ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    )}>
                        <div className={cn("size-2 rounded-full", vehicle.status === 'in_trip' ? "bg-blue-400" : "bg-emerald-400")} />
                        {vehicle.status === 'in_trip' ? 'Em Viagem' : 'Disponível'}
                    </div>
                </div>
            </div>

            <main className="px-4 -mt-12 relative z-20 space-y-4">
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white dark:bg-card-dark rounded-2xl p-4 shadow-lg shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-white/5 text-center">
                        <Icon name="speed" className="text-primary text-xl mb-2 mx-auto" />
                        <span className="text-lg font-bold text-slate-900 dark:text-white block">{vehicle.avgConsumption}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">Consumo</span>
                    </div>
                    <div className="bg-white dark:bg-card-dark rounded-2xl p-4 shadow-lg shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-white/5 text-center">
                        <Icon name="local_gas_station" className="text-emerald-500 text-xl mb-2 mx-auto" />
                        <span className="text-lg font-bold text-slate-900 dark:text-white block">{vehicle.fuelLevel}%</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">Tanque</span>
                    </div>
                    <div className="bg-white dark:bg-card-dark rounded-2xl p-4 shadow-lg shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-white/5 text-center">
                        <Icon name="map" className="text-blue-500 text-xl mb-2 mx-auto" />
                        <span className="text-lg font-bold text-slate-900 dark:text-white block">{vehicle.trips}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">Viagens</span>
                    </div>
                </div>

                {/* Driver Card */}
                <div className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-white/5">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <Icon name="person" className="text-primary" />
                            Motorista Atual
                        </h2>
                        <button
                            onClick={() => setIsLinkDriverModalOpen(true)}
                            className="text-xs font-bold text-primary hover:underline"
                        >
                            Alterar
                        </button>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="size-12 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-white/10">
                            <Icon name="person" className="text-slate-400 text-xl" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white">{vehicle.currentDriver}</h3>
                            <span className="text-xs text-emerald-500 font-medium">Desde 24/10/2023</span>
                        </div>
                    </div>
                </div>

                {/* Maintenance Status */}
                <div className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-white/5">
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Icon name="build" className="text-primary" />
                        Manutenção
                    </h2>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-white/5">
                            <span className="text-sm text-slate-600 dark:text-slate-300">Odômetro Atual</span>
                            <span className="font-mono font-bold text-slate-900 dark:text-white">{vehicle.mileage.toLocaleString()} km</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 dark:text-slate-300">Próxima Revisão</span>
                            <span className="font-mono font-bold text-amber-500">{vehicle.nextMaintenance}</span>
                        </div>
                    </div>
                </div>

                {/* Location */}
                <div className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-white/5">
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Icon name="location_on" className="text-primary" />
                        Localização Atual
                    </h2>
                    <div className="bg-slate-100 dark:bg-surface-dark rounded-xl p-4 flex items-start gap-3">
                        <Icon name="navigation" className="text-blue-500 mt-1" />
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{vehicle.location}</p>
                    </div>
                </div>

            </main>

            {/* Link Driver Modal (Placeholder) */}
            {isLinkDriverModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
                    <div className="bg-white dark:bg-card-dark w-full max-w-sm rounded-3xl p-6 animate-slide-up sm:animate-scale-in">
                        <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">Vincular Motorista</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Selecione o motorista para assumir este veículo.</p>

                        <div className="space-y-2 mb-6 max-h-48 overflow-y-auto">
                            {['Carlos Oliveira', 'João Souza', 'Pedro Alves'].map(driver => (
                                <button key={driver} className="w-full p-3 rounded-xl bg-slate-50 dark:bg-surface-dark hover:bg-slate-100 dark:hover:bg-white/10 text-left text-sm font-medium transition-colors flex items-center justify-between group">
                                    {driver}
                                    {vehicle.currentDriver === driver && <Icon name="check" className="text-emerald-500" />}
                                </button>
                            ))}
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setIsLinkDriverModalOpen(false)}
                                className="flex-1 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={() => setIsLinkDriverModalOpen(false)}
                                className="flex-1 py-3 rounded-xl bg-primary text-slate-900 font-bold text-sm"
                            >
                                Salvar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
