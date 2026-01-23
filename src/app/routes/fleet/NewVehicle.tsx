import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Truck, Save } from 'lucide-react'
import { useUIStore } from '@/stores/ui.store'

interface VehicleForm {
    plate: string
    model: string
    type: string
    capacityKg: string
    capacityM3: string
    tankCapacity: string
}

const VEHICLE_TYPES = [
    { value: 'truck', label: 'Caminhão' },
    { value: 'trailer', label: 'Carreta' },
    { value: 'van', label: 'Van' },
    { value: 'pickup', label: 'Pickup' },
]

export default function NewVehicle() {
    const navigate = useNavigate()
    const { addToast } = useUIStore()

    const [form, setForm] = useState<VehicleForm>({
        plate: '',
        model: '',
        type: 'truck',
        capacityKg: '',
        capacityM3: '',
        tankCapacity: '',
    })

    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        addToast({
            type: 'success',
            title: 'Veículo cadastrado!',
            message: `${form.plate} foi adicionado à sua frota.`,
        })

        setIsLoading(false)
        navigate('/fleet')
    }

    return (
        <div className="min-h-full">
            {/* Header */}
            <div className="px-5 pb-4 flex items-center gap-3">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </button>
                <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Novo Veículo</h2>
                    <p className="text-xs text-slate-500">Cadastre um novo caminhão</p>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-5 space-y-6 pb-32">
                {/* Vehicle Icon */}
                <div className="flex justify-center">
                    <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <Truck className="w-12 h-12 text-primary" />
                    </div>
                </div>

                {/* Basic Info */}
                <div className="card p-5 space-y-4">
                    <h3 className="font-bold text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        Informações Básicas
                    </h3>

                    <div>
                        <label htmlFor="plate" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Placa *
                        </label>
                        <input
                            type="text"
                            id="plate"
                            name="plate"
                            value={form.plate}
                            onChange={handleChange}
                            placeholder="ABC-1234"
                            className="input uppercase"
                            required
                            maxLength={8}
                        />
                    </div>

                    <div>
                        <label htmlFor="model" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Modelo *
                        </label>
                        <input
                            type="text"
                            id="model"
                            name="model"
                            value={form.model}
                            onChange={handleChange}
                            placeholder="Scania R450"
                            className="input"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="type" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Tipo *
                        </label>
                        <select
                            id="type"
                            name="type"
                            value={form.type}
                            onChange={handleChange}
                            className="input"
                            required
                        >
                            {VEHICLE_TYPES.map((type) => (
                                <option key={type.value} value={type.value}>
                                    {type.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Capacity */}
                <div className="card p-5 space-y-4">
                    <h3 className="font-bold text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        Capacidade
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="capacityKg" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Peso (kg)
                            </label>
                            <input
                                type="number"
                                id="capacityKg"
                                name="capacityKg"
                                value={form.capacityKg}
                                onChange={handleChange}
                                placeholder="30000"
                                className="input"
                            />
                        </div>

                        <div>
                            <label htmlFor="capacityM3" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                Volume (m³)
                            </label>
                            <input
                                type="number"
                                id="capacityM3"
                                name="capacityM3"
                                value={form.capacityM3}
                                onChange={handleChange}
                                placeholder="90"
                                className="input"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="tankCapacity" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Capacidade do Tanque (L)
                        </label>
                        <input
                            type="number"
                            id="tankCapacity"
                            name="tankCapacity"
                            value={form.tankCapacity}
                            onChange={handleChange}
                            placeholder="600"
                            className="input"
                        />
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-primary w-full py-4 text-base font-bold disabled:opacity-50"
                >
                    {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                            <span className="w-5 h-5 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin" />
                            Salvando...
                        </span>
                    ) : (
                        <span className="flex items-center justify-center gap-2">
                            <Save className="w-5 h-5" />
                            Cadastrar Veículo
                        </span>
                    )}
                </button>
            </form>
        </div>
    )
}
