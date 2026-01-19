import { Outlet, NavLink } from 'react-router-dom';
import { Home, Play, Calendar, Settings } from 'lucide-react';

export function AppLayout() {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto pb-20 md:pb-0 md:pl-64">
                <Outlet />
            </main>

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex fixed top-0 left-0 w-64 h-full border-r border-border bg-card flex-col p-6 space-y-8">
                <div className="flex items-center space-x-2 px-2">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                        <span className="font-bold text-white">B</span>
                    </div>
                    <h1 className="text-xl font-bold tracking-tight">NeuroRelief</h1>
                </div>

                <nav className="flex flex-col space-y-2">
                    <NavItems />
                </nav>
            </aside>

            {/* Mobile Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 w-full border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 px-6 py-4 flex justify-between items-center z-50">
                <NavItems mobile />
            </nav>
        </div>
    );
}

function NavItems({ mobile }: { mobile?: boolean }) {
    const items = [
        { to: "/", icon: Home, label: "Home" },
        { to: "/session/setup", icon: Play, label: "Session" },
        { to: "/history", icon: Calendar, label: "History" },
        { to: "/settings", icon: Settings, label: "Settings" },
    ];

    return (
        <>
            {items.map(item => (
                <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) => `
                        flex items-center ${mobile ? 'flex-col space-y-1' : 'space-x-4 px-4 py-3'} 
                        rounded-xl transition-all duration-200
                        ${isActive
                            ? 'text-primary bg-primary/10 font-medium'
                            : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'}
                    `}
                >
                    <item.icon className={mobile ? "w-6 h-6" : "w-5 h-5"} />
                    <span className={mobile ? "text-[10px]" : "text-sm"}>{item.label}</span>
                </NavLink>
            ))}
        </>
    )
}
