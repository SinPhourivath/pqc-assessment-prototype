import { useLocation } from 'react-router-dom';
import { Moon, Sun, Bell } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const pageTitles: Record<string, { title: string; description: string }> = {
    '/': { title: 'Dashboard', description: 'Overview of PQC SDK assessment status' },
    '/performance': { title: 'Performance Benchmarking', description: 'Execution times, memory usage, and overhead analysis' },
    '/security': { title: 'Security Validation', description: 'NIST/FIPS test vector validation and compliance' },
    '/tls-inspection': { title: 'TLS Inspection', description: 'Analyze TLS handshake parameters and post-quantum readiness' },
    '/correctness': { title: 'Correctness Checking', description: 'Integration, regression, and error handling tests' },
    '/settings': { title: 'Settings', description: 'Thresholds, scheduling, and configuration' },
};

interface HeaderProps {
    darkMode: boolean;
    onToggleDarkMode: () => void;
}

export function Header({ darkMode, onToggleDarkMode }: HeaderProps) {
    const location = useLocation();
    const page = pageTitles[location.pathname] ?? pageTitles['/'];

    return (
        <header className="flex h-16 items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-6 backdrop-blur-xl">
            <div>
                <div className="flex items-center gap-3">
                    <h2 className="text-lg font-semibold tracking-tight">{page.title}</h2>
                    <Badge variant="secondary" className="text-[10px] font-medium uppercase tracking-wider">
                        FIPS Validated
                    </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{page.description}</p>
            </div>

            <div className="flex items-center gap-2">
                {/* Notifications */}
                <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-cyan-500" />
                </Button>

                {/* Dark Mode Toggle */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onToggleDarkMode}
                    className="text-muted-foreground hover:text-foreground"
                >
                    {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>

                {/* Last Run */}
                <div className="ml-2 hidden rounded-lg bg-white/[0.04] px-3 py-1.5 md:block">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Last Run</p>
                    <p className="text-xs font-medium">Feb 10, 2026 09:15</p>
                </div>
            </div>
        </header>
    );
}
