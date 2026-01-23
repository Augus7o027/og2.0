import { Outlet } from 'react-router-dom'
import BottomNav from './BottomNav'

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark pb-24">
            <main className="animate-fade-in">
                <Outlet />
            </main>
            <BottomNav />
        </div>
    )
}
