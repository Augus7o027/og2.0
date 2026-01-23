import { create } from 'zustand'

interface UIState {
    // Sidebar
    isSidebarOpen: boolean
    toggleSidebar: () => void
    setSidebarOpen: (open: boolean) => void

    // Theme
    isDarkMode: boolean
    toggleDarkMode: () => void

    // Modal
    activeModal: string | null
    modalData: unknown
    openModal: (name: string, data?: unknown) => void
    closeModal: () => void

    // Toast notifications
    toasts: Toast[]
    addToast: (toast: Omit<Toast, 'id'>) => void
    removeToast: (id: string) => void
}

interface Toast {
    id: string
    type: 'success' | 'error' | 'warning' | 'info'
    title: string
    message?: string
    duration?: number
}

export const useUIStore = create<UIState>((set) => ({
    // Sidebar
    isSidebarOpen: false,
    toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
    setSidebarOpen: (open) => set({ isSidebarOpen: open }),

    // Theme
    isDarkMode: false,
    toggleDarkMode: () => {
        set((state) => {
            const newDarkMode = !state.isDarkMode
            if (newDarkMode) {
                document.documentElement.classList.add('dark')
            } else {
                document.documentElement.classList.remove('dark')
            }
            return { isDarkMode: newDarkMode }
        })
    },

    // Modal
    activeModal: null,
    modalData: null,
    openModal: (name, data = null) => set({ activeModal: name, modalData: data }),
    closeModal: () => set({ activeModal: null, modalData: null }),

    // Toasts
    toasts: [],
    addToast: (toast) => {
        const id = Math.random().toString(36).substring(7)
        set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }))

        // Auto remove after duration
        const duration = toast.duration ?? 5000
        setTimeout(() => {
            set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }))
        }, duration)
    },
    removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}))
