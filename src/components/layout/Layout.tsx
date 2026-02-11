import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';

interface LayoutProps {
    darkMode: boolean;
    onToggleDarkMode: () => void;
}

export function Layout({ darkMode, onToggleDarkMode }: LayoutProps) {
    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <Sidebar />
            <div className="flex flex-1 flex-col overflow-hidden">
                <Header darkMode={darkMode} onToggleDarkMode={onToggleDarkMode} />
                <main className="flex-1 overflow-y-auto p-6">
                    <div className="mx-auto max-w-7xl animate-in fade-in duration-500">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
