import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import ConfirmModal from '@/components/ui/ConfirmModal'
import { cn } from '@/lib/utils'

const MOCK_TENANTS = [
    {
        id: '1',
        name: 'Transportadora Silva e Filhos',
        document: '12.345.678/0001-90',
        plan: 'Enterprise',
        owner: 'Carlos Silva',
        status: 'active',
        users: 12,
        drivers: 45,
        lastAccess: 'Hoje, 09:30'
    },
    {
        id: '2',
        name: 'Logística Brasil Sul',
        document: '98.765.432/0001-10',
        plan: 'Pro',
        owner: 'Roberto Souza',
        status: 'active',
        users: 5,
        drivers: 12,
        lastAccess: 'Ontem, 16:45'
    },
    {
        id: '3',
        name: 'TransNorte Cargas',
        document: '45.678.901/0001-23',
        plan: 'Starter',
        owner: 'Marcos Oliveira',
        status: 'blocked',
        users: 2,
        drivers: 3,
        lastAccess: '23/10/2023'
    }
]

export default function TenantList() {
    const navigate = useNavigate()
    const [searchTerm, setSearchTerm] = useState('')
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [selectedTenantId, setSelectedTenantId] = useState<string | null>(null)

    const filteredTenants = MOCK_TENANTS.filter(t =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.document.includes(searchTerm)
    )

    const handleDeleteClick = (id: string) => {
        setSelectedTenantId(id)
        setShowDeleteModal(true)
    }

    const handleConfirmDelete = () => {
        // Logic to delete tenant would go here
        console.log('Deleting tenant:', selectedTenantId)
        setShowDeleteModal(false)
    }

    const handleImpersonate = (tenant: typeof MOCK_TENANTS[0]) => {
        console.log(`Impersonating ${tenant.name}`)
        navigate('/dashboard')
        // In a real app, this would swap the user context and redirect
    }

    return (
        <div className="flex flex-col min-h-screen pb-8">
            <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2 border-b border-slate-200 dark:border-white/5">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors">
                            <Icon name="arrow_back" />
                        </button>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Gestão de Empresas</h1>
                    </div>
                </div>

                <div className="relative">
                    <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Buscar empresa..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-100 dark:bg-card-dark pl-10 pr-4 py-2.5 rounded-xl border-none focus:ring-2 focus:ring-primary text-sm shadow-inner text-slate-900 dark:text-white"
                    />
                </div>
            </header>

            <main className="p-4 space-y-4">
                {filteredTenants.map((tenant) => (
                    <div key={tenant.id} className="bg-white dark:bg-card-dark p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-white/5">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-bold text-slate-900 dark:text-white">{tenant.name}</h3>
                                    {tenant.status === 'blocked' && (
                                        <Icon name="lock" className="text-red-500 text-xs" />
                                    )}
                                </div>
                                <span className="text-xs text-slate-400 font-mono">{tenant.document}</span>
                            </div>
                            <span className={cn(
                                "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border",
                                tenant.plan === 'Enterprise' ? "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20" :
                                    tenant.plan === 'Pro' ? "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20" :
                                        "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/20"
                            )}>
                                {tenant.plan}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 my-4 py-3 border-y border-slate-50 dark:border-white/5">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-400 uppercase font-bold mb-1">Responsável</span>
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{tenant.owner}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-400 uppercase font-bold mb-1">Último Acesso</span>
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{tenant.lastAccess}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-400 uppercase font-bold mb-1">Usuários</span>
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{tenant.users}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-400 uppercase font-bold mb-1">Motoristas</span>
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{tenant.drivers}</span>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => handleImpersonate(tenant)}
                                className="flex-1 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                            >
                                <Icon name="visibility" className="text-base" />
                                Visualizar
                            </button>
                            <button
                                onClick={() => handleDeleteClick(tenant.id)}
                                className="w-10 flex items-center justify-center rounded-xl bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors"
                            >
                                <Icon name="delete" />
                            </button>
                        </div>
                    </div>
                ))}
            </main>

            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleConfirmDelete}
                title="Excluir Empresa?"
                description="Esta ação removerá permanentemente todos os dados da empresa, incluindo usuários, motoristas e lançamentos. Esta ação não pode ser desfeita."
                confirmText="Sim, excluir"
                variant="danger"
            />
        </div>
    )
}
