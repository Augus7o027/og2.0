export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            companies: {
                Row: {
                    id: string
                    name: string
                    cnpj: string
                    phone: string | null
                    address: string | null
                    subscription_tier: 'free' | 'pro' | 'enterprise'
                    settings: Json
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    name: string
                    cnpj: string
                    phone?: string | null
                    address?: string | null
                    subscription_tier?: 'free' | 'pro' | 'enterprise'
                    settings?: Json
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    name?: string
                    cnpj?: string
                    phone?: string | null
                    address?: string | null
                    subscription_tier?: 'free' | 'pro' | 'enterprise'
                    settings?: Json
                    created_at?: string
                    updated_at?: string
                }
            }
            profiles: {
                Row: {
                    id: string
                    company_id: string | null
                    role: 'super_admin' | 'owner' | 'manager' | 'driver' | 'financial' | 'operational'
                    full_name: string | null
                    email: string | null
                    avatar_url: string | null
                    phone: string | null
                    preferences: Json
                    last_login: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id: string
                    company_id?: string | null
                    role: 'super_admin' | 'owner' | 'manager' | 'driver' | 'financial' | 'operational'
                    full_name?: string | null
                    email?: string | null
                    avatar_url?: string | null
                    phone?: string | null
                    preferences?: Json
                    last_login?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    company_id?: string | null
                    role?: 'super_admin' | 'owner' | 'manager' | 'driver' | 'financial' | 'operational'
                    full_name?: string | null
                    email?: string | null
                    avatar_url?: string | null
                    phone?: string | null
                    preferences?: Json
                    last_login?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            vehicles: {
                Row: {
                    id: string
                    company_id: string
                    plate: string
                    model: string | null
                    brand: string | null
                    type: string | null
                    year: number | null
                    capacity_kg: number | null
                    capacity_m3: number | null
                    status: 'active' | 'in_trip' | 'maintenance' | 'inactive' | null
                    current_driver_id: string | null
                    is_active: boolean | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    company_id: string
                    plate: string
                    model?: string | null
                    brand?: string | null
                    type?: string | null
                    year?: number | null
                    capacity_kg?: number | null
                    capacity_m3?: number | null
                    status?: 'active' | 'in_trip' | 'maintenance' | 'inactive' | null
                    current_driver_id?: string | null
                    is_active?: boolean | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    company_id?: string
                    plate?: string
                    model?: string | null
                    brand?: string | null
                    type?: string | null
                    year?: number | null
                    capacity_kg?: number | null
                    capacity_m3?: number | null
                    status?: 'active' | 'in_trip' | 'maintenance' | 'inactive' | null
                    current_driver_id?: string | null
                    is_active?: boolean | null
                    created_at?: string
                    updated_at?: string
                }
            }
            drivers: {
                Row: {
                    id: string
                    company_id: string
                    cnh_number: string | null
                    cnh_category: string | null
                    cnh_expiry: string | null
                    admission_date: string | null
                    is_active: boolean | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id: string
                    company_id: string
                    cnh_number?: string | null
                    cnh_category?: string | null
                    cnh_expiry?: string | null
                    admission_date?: string | null
                    is_active?: boolean | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    company_id?: string
                    cnh_number?: string | null
                    cnh_category?: string | null
                    cnh_expiry?: string | null
                    admission_date?: string | null
                    is_active?: boolean | null
                    created_at?: string
                    updated_at?: string
                }
            }
            trips: {
                Row: {
                    id: string
                    company_id: string
                    trip_number: number
                    driver_id: string | null
                    vehicle_id: string | null
                    origin: string
                    destination: string
                    status: 'scheduled' | 'active' | 'completed' | 'canceled' | null
                    scheduled_start: string | null
                    scheduled_end: string | null
                    actual_start: string | null
                    actual_end: string | null
                    cargo_type: string | null
                    weight_kg: number | null
                    freight_value: number | null
                    distance_km: number | null
                    route_data: Json | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    company_id: string
                    trip_number?: number
                    driver_id?: string | null
                    vehicle_id?: string | null
                    origin: string
                    destination: string
                    status?: 'scheduled' | 'active' | 'completed' | 'canceled' | null
                    scheduled_start?: string | null
                    scheduled_end?: string | null
                    actual_start?: string | null
                    actual_end?: string | null
                    cargo_type?: string | null
                    weight_kg?: number | null
                    freight_value?: number | null
                    distance_km?: number | null
                    route_data?: Json | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    company_id?: string
                    trip_number?: number
                    driver_id?: string | null
                    vehicle_id?: string | null
                    origin?: string
                    destination?: string
                    status?: 'scheduled' | 'active' | 'completed' | 'canceled' | null
                    scheduled_start?: string | null
                    scheduled_end?: string | null
                    actual_start?: string | null
                    actual_end?: string | null
                    cargo_type?: string | null
                    weight_kg?: number | null
                    freight_value?: number | null
                    distance_km?: number | null
                    route_data?: Json | null
                    created_at?: string
                    updated_at?: string
                }
            }
            transactions: {
                Row: {
                    id: string
                    company_id: string
                    trip_id: string | null
                    vehicle_id: string | null
                    driver_id: string | null
                    type: 'income' | 'expense'
                    category: string
                    description: string | null
                    amount: number
                    date: string
                    receipt_url: string | null
                    status: 'pending' | 'completed' | 'canceled' | null
                    created_by: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    company_id: string
                    trip_id?: string | null
                    vehicle_id?: string | null
                    driver_id?: string | null
                    type: 'income' | 'expense'
                    category: string
                    description?: string | null
                    amount?: number
                    date?: string
                    receipt_url?: string | null
                    status?: 'pending' | 'completed' | 'canceled' | null
                    created_by?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    company_id?: string
                    trip_id?: string | null
                    vehicle_id?: string | null
                    driver_id?: string | null
                    type?: 'income' | 'expense'
                    category?: string
                    description?: string | null
                    amount?: number
                    date?: string
                    receipt_url?: string | null
                    status?: 'pending' | 'completed' | 'canceled' | null
                    created_by?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            checklist_templates: {
                Row: {
                    id: string
                    company_id: string
                    title: string
                    description: string | null
                    items: Json
                    is_recurring: boolean | null
                    recurrence_rule: string | null
                    is_active: boolean | null
                    created_by: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    company_id: string
                    title: string
                    description?: string | null
                    items?: Json
                    is_recurring?: boolean | null
                    recurrence_rule?: string | null
                    is_active?: boolean | null
                    created_by?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    company_id?: string
                    title?: string
                    description?: string | null
                    items?: Json
                    is_recurring?: boolean | null
                    recurrence_rule?: string | null
                    is_active?: boolean | null
                    created_by?: string | null
                    created_at?: string
                }
            }
            checklist_executions: {
                Row: {
                    id: string
                    template_id: string | null
                    company_id: string
                    vehicle_id: string | null
                    driver_id: string | null
                    status: 'pending' | 'completed' | 'failed' | null
                    responses: Json | null
                    photos: Json | null
                    location: Json | null
                    notes: string | null
                    completed_at: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    template_id?: string | null
                    company_id: string
                    vehicle_id?: string | null
                    driver_id?: string | null
                    status?: 'pending' | 'completed' | 'failed' | null
                    responses?: Json | null
                    photos?: Json | null
                    location?: Json | null
                    notes?: string | null
                    completed_at?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    template_id?: string | null
                    company_id?: string
                    vehicle_id?: string | null
                    driver_id?: string | null
                    status?: 'pending' | 'completed' | 'failed' | null
                    responses?: Json | null
                    photos?: Json | null
                    location?: Json | null
                    notes?: string | null
                    completed_at?: string | null
                    created_at?: string
                }
            }
            fuel_records: {
                Row: {
                    id: string
                    company_id: string
                    vehicle_id: string
                    driver_id: string | null
                    liters: number
                    price_per_liter: number
                    total_amount: number
                    odometer: number | null
                    full_tank: boolean | null
                    fuel_type: string | null
                    station_name: string | null
                    receipt_photo_url: string | null
                    pump_photo_url: string | null
                    odometer_photo_url: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    company_id: string
                    vehicle_id: string
                    driver_id?: string | null
                    liters: number
                    price_per_liter: number
                    total_amount: number
                    odometer?: number | null
                    full_tank?: boolean | null
                    fuel_type?: string | null
                    station_name?: string | null
                    receipt_photo_url?: string | null
                    pump_photo_url?: string | null
                    odometer_photo_url?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    company_id?: string
                    vehicle_id?: string
                    driver_id?: string | null
                    liters?: number
                    price_per_liter?: number
                    total_amount?: number
                    odometer?: number | null
                    full_tank?: boolean | null
                    fuel_type?: string | null
                    station_name?: string | null
                    receipt_photo_url?: string | null
                    pump_photo_url?: string | null
                    odometer_photo_url?: string | null
                    created_at?: string
                }
            }
            alerts: {
                Row: {
                    id: string
                    company_id: string
                    user_id: string | null
                    type: string
                    severity: 'info' | 'warning' | 'critical' | null
                    title: string
                    message: string
                    related_entity_type: string | null
                    related_entity_id: string | null
                    is_read: boolean | null
                    is_resolved: boolean | null
                    resolved_at: string | null
                    resolved_by: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    company_id: string
                    user_id?: string | null
                    type: string
                    severity?: 'info' | 'warning' | 'critical' | null
                    title: string
                    message: string
                    related_entity_type?: string | null
                    related_entity_id?: string | null
                    is_read?: boolean | null
                    is_resolved?: boolean | null
                    resolved_at?: string | null
                    resolved_by?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    company_id?: string
                    user_id?: string | null
                    type?: string
                    severity?: 'info' | 'warning' | 'critical' | null
                    title?: string
                    message?: string
                    related_entity_type?: string | null
                    related_entity_id?: string | null
                    is_read?: boolean | null
                    is_resolved?: boolean | null
                    resolved_at?: string | null
                    resolved_by?: string | null
                    created_at?: string
                }
            }
            messages: {
                Row: {
                    id: string
                    company_id: string
                    user_id: string | null
                    contact_phone: string
                    direction: 'inbound' | 'outbound'
                    type: string | null
                    content: string | null
                    status: string | null
                    external_id: string | null
                    metadata: Json | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    company_id: string
                    user_id?: string | null
                    contact_phone: string
                    direction: 'inbound' | 'outbound'
                    type?: string | null
                    content?: string | null
                    status?: string | null
                    external_id?: string | null
                    metadata?: Json | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    company_id?: string
                    user_id?: string | null
                    contact_phone?: string
                    direction?: 'inbound' | 'outbound'
                    type?: string | null
                    content?: string | null
                    status?: string | null
                    external_id?: string | null
                    metadata?: Json | null
                    created_at?: string
                }
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}

// Helpers
export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type Enums<T extends keyof Database['public']['Enums']> = Database['public']['Enums'][T]

// Specific Types
export type Company = Tables<'companies'>
export type Profile = Tables<'profiles'>
export type UserRole = Profile['role'] // Derived
export type Vehicle = Tables<'vehicles'>
export type Driver = Tables<'drivers'>
export type Trip = Tables<'trips'>
export type Transaction = Tables<'transactions'>
export type Message = Tables<'messages'>
export type ChecklistTemplate = Tables<'checklist_templates'>
export type ChecklistExecution = Tables<'checklist_executions'>
export type FuelRecord = Tables<'fuel_records'>
export type Alert = Tables<'alerts'>
