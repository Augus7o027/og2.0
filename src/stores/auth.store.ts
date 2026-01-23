import { create } from 'zustand'
import { supabase } from '@/lib/supabase'
import type { Profile, UserRole } from '@/lib/types/database.types'

interface AuthState {
    user: Profile | null
    isAuthenticated: boolean
    isLoading: boolean
    error: string | null

    // Actions
    setUser: (user: Profile | null) => void
    setLoading: (loading: boolean) => void
    login: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
    initializeListener: () => void
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,

    setUser: (user) => set({ user, isAuthenticated: !!user }),
    setLoading: (isLoading) => set({ isLoading }),

    login: async (email, password) => {
        set({ isLoading: true, error: null })
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) throw error

            if (data.user) {
                // Fetch profile
                const { data: profile, error: profileError } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', data.user.id)
                    .single()

                if (profileError) throw profileError

                set({ user: profile, isAuthenticated: true, isLoading: false })
            }
        } catch (error: any) {
            set({
                error: error.message || 'Erro ao fazer login',
                isLoading: false,
                isAuthenticated: false
            })
            throw error
        }
    },

    logout: async () => {
        set({ isLoading: true })
        await supabase.auth.signOut()
        set({ user: null, isAuthenticated: false, isLoading: false, error: null })
    },

    initializeListener: () => {
        // Check current session immediately
        supabase.auth.getSession().then(async ({ data: { session } }) => {
            if (session?.user) {
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', session.user.id)
                    .single()

                if (profile) {
                    set({ user: profile, isAuthenticated: true, isLoading: false })
                } else {
                    set({ isLoading: false })
                }
            } else {
                set({ isLoading: false })
            }
        })

        // Listen for changes
        supabase.auth.onAuthStateChange(async (event, session) => {
            if (event === 'SIGNED_IN' && session?.user) {
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', session.user.id)
                    .single()
                set({ user: profile, isAuthenticated: true, isLoading: false })
            } else if (event === 'SIGNED_OUT') {
                set({ user: null, isAuthenticated: false, isLoading: false })
            }
        })
    }
}))

// Helper hooks
export function useUser() {
    return useAuthStore((state) => state.user)
}

export function useUserRole(): UserRole | null {
    return useAuthStore((state) => state.user?.role ?? null)
}

export function useIsAdmin() {
    return useAuthStore((state) => state.user?.role === 'super_admin')
}

export function useIsOwner() {
    const role = useUserRole()
    return role === 'super_admin' || role === 'owner'
}

