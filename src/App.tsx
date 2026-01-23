import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './stores/auth.store'

// Layouts
import MainLayout from './components/layout/MainLayout'

// Auth Pages
// Auth Pages
import Login from './app/routes/auth/Login'
import ForgotPassword from './app/routes/auth/ForgotPassword'

// Dashboard Pages
import ManagerDashboard from './app/routes/dashboard/ManagerDashboard'
import DriverDashboard from './app/routes/dashboard/DriverDashboard'
import SuperAdminDashboard from './app/routes/dashboard/SuperAdminDashboard'
import TenantList from './app/routes/dashboard/TenantList'

// Fleet Pages
import FleetList from './app/routes/fleet/FleetList'
import NewTruck from './app/routes/fleet/NewTruck'
import VehicleDetails from './app/routes/fleet/VehicleDetails'

// Driver Pages
import DriverList from './app/routes/drivers/DriverList'
import NewDriver from './app/routes/drivers/NewDriver'
import DriverDetails from './app/routes/drivers/DriverDetails'

// Transaction Pages
import TransactionsList from './app/routes/transactions/TransactionsList'
import TransactionDetails from './app/routes/transactions/TransactionDetails'
import NewTransaction from './app/routes/transactions/NewTransaction'
import TripReport from './app/routes/reports/TripReport'
import DREReport from './app/routes/reports/DREReport'

// Fuel Pages
import FuelAnalysis from './app/routes/fuel/FuelAnalysis'

// Checklist Pages
import Checklists from './app/routes/checklists/Checklists'
import ChecklistDetails from './app/routes/checklists/ChecklistDetails'
import NewChecklist from './app/routes/checklists/NewChecklist'

// Trip Pages
import TripsList from './app/routes/trips/TripsList'
import NewTrip from './app/routes/trips/NewTrip'

// Ranking Page
import Ranking from './app/routes/ranking/Ranking'

// Alert Pages
import AlertsInbox from './app/routes/alerts/AlertsInbox'

// Settings Pages
import Settings from './app/routes/settings/Settings'
import UsersPermissions from './app/routes/settings/UsersPermissions'
import WhatsAppSettings from './app/routes/settings/WhatsAppSettings'
import MessageLogs from './app/routes/settings/MessageLogs'
import CompanySettings from './app/routes/settings/CompanySettings'
import NotificationSettings from './app/routes/settings/NotificationSettings'
import ThemeSettings from './app/routes/settings/ThemeSettings'

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading } = useAuthStore()

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background-dark">
                <div className="animate-pulse text-primary text-xl">Carregando...</div>
            </div>
        )
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return <>{children}</>
}

// Wrapper for Fullscreen Protected Routes to allow them to exist without MainLayout but still be protected
function FullscreenRoute({ children }: { children: React.ReactNode }) {
    return (
        <ProtectedRoute>
            <div className="animate-fade-in min-h-screen bg-background-light dark:bg-background-dark">
                {children}
            </div>
        </ProtectedRoute>
    )
}

import { useEffect } from 'react'
import { useUIStore } from './stores/ui.store'

function App() {
    const { isDarkMode } = useUIStore()
    const { initializeListener } = useAuthStore()

    useEffect(() => {
        initializeListener()
    }, [])

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }, [isDarkMode])

    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Protected Main Routes (Wrapped in MainLayout) */}
            <Route
                element={
                    <ProtectedRoute>
                        <MainLayout />
                    </ProtectedRoute>
                }
            >
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<ManagerDashboard />} />
                <Route path="dashboard/driver" element={<DriverDashboard />} />
                <Route path="dashboard/admin" element={<SuperAdminDashboard />} />
                <Route path="dashboard/admin/tenants" element={<TenantList />} />

                <Route path="fleet" element={<FleetList />} />
                <Route path="fleet/:id" element={<VehicleDetails />} />
                <Route path="drivers" element={<DriverList />} />
                <Route path="drivers/:id" element={<DriverDetails />} />
                <Route path="transactions" element={<TransactionsList />} />
                <Route path="transactions/:id" element={<TransactionDetails />} />
                <Route path="fuel" element={<FuelAnalysis />} />
                <Route path="checklists" element={<Checklists />} />
                <Route path="checklists/:id" element={<ChecklistDetails />} />
                <Route path="trips" element={<TripsList />} />
                <Route path="ranking" element={<Ranking />} />
                <Route path="alerts" element={<AlertsInbox />} />

                <Route path="settings" element={<Settings />} />
                <Route path="settings/users" element={<UsersPermissions />} />
                <Route path="settings/whatsapp" element={<WhatsAppSettings />} />
                <Route path="settings/messages" element={<MessageLogs />} />
                <Route path="settings/company" element={<CompanySettings />} />
                <Route path="settings/notifications" element={<NotificationSettings />} />
                <Route path="settings/theme" element={<ThemeSettings />} />
            </Route>

            {/* Protected Fullscreen Routes (No MainLayout/BottomNav) */}
            <Route path="fleet/new" element={<FullscreenRoute><NewTruck /></FullscreenRoute>} />
            <Route path="drivers/new" element={<FullscreenRoute><NewDriver /></FullscreenRoute>} />
            <Route path="reports/trip" element={<FullscreenRoute><TripReport /></FullscreenRoute>} />
            <Route path="reports/dre" element={<FullscreenRoute><DREReport /></FullscreenRoute>} />
            <Route path="checklists/new" element={<FullscreenRoute><NewChecklist /></FullscreenRoute>} />
            <Route path="trips/new" element={<FullscreenRoute><NewTrip /></FullscreenRoute>} />
            <Route path="transactions/new" element={<FullscreenRoute><NewTransaction /></FullscreenRoute>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default App
