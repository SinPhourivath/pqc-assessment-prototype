import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    Gauge,
    ShieldCheck,
    Scan,
    CheckSquare,
    Settings,
    ChevronLeft,
    ChevronRight,
    Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/performance', icon: Gauge, label: 'Performance' },
    { to: '/security', icon: ShieldCheck, label: 'Security' },
    { to: '/tls-inspection', icon: Scan, label: 'TLS Inspection' },
    { to: '/correctness', icon: CheckSquare, label: 'Correctness' },
    { to: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside
            className={cn(
                'flex h-screen flex-col border-r border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl transition-all duration-300',
                collapsed ? 'w-[72px]' : 'w-[260px]'
            )}
        >
            {/* Brand */}
            <div className="flex h-16 items-center gap-3 px-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/25">
                    <Shield className="h-5 w-5 text-white" />
                </div>
                {!collapsed && (
                    <div className="overflow-hidden">
                        <h1 className="truncate text-sm font-bold tracking-tight">PQC Assessment</h1>
                        <p className="truncate text-[11px] text-muted-foreground">Prototype</p>
                    </div>
                )}
            </div>

            <Separator className="bg-white/[0.06]" />

            {/* Navigation */}
            <nav className="flex-1 space-y-1 p-3">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                            cn(
                                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                                isActive
                                    ? 'bg-cyan-500/10 text-cyan-400 shadow-sm shadow-cyan-500/10'
                                    : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground'
                            )
                        }
                    >
                        <item.icon className="h-5 w-5 shrink-0" />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                    </NavLink>
                ))}
            </nav>

            {/* Collapse Toggle */}
            <div className="border-t border-white/[0.06] p-3">
                <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-center text-muted-foreground hover:text-foreground"
                    onClick={() => setCollapsed(!collapsed)}
                >
                    {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                    {!collapsed && <span className="ml-2">Collapse</span>}
                </Button>
            </div>

            {/* SDK Version */}
            {!collapsed && (
                <div className="border-t border-white/[0.06] px-4 py-3">
                    <div className="rounded-lg bg-white/[0.04] px-3 py-2">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">SDK Version</p>
                        <p className="text-sm font-semibold text-cyan-400">v2.1.0</p>
                    </div>
                </div>
            )}
        </aside>
    );
}
