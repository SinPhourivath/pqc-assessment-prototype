import { cn } from '@/lib/utils';
import type { TestVectorStatus, CorrectnessTest } from '@/types';
import { CheckCircle2, XCircle, AlertTriangle, Clock, MinusCircle } from 'lucide-react';

type StatusType = TestVectorStatus | CorrectnessTest['status'] | 'compliant' | 'non-compliant' | 'partial' | 'pending' | 'active' | 'deprecated' | 'experimental';

const config: Record<string, { label: string; className: string; icon: React.ReactNode }> = {
    pass: { label: 'Pass', className: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
    fail: { label: 'Fail', className: 'bg-red-500/15 text-red-400 border-red-500/30', icon: <XCircle className="h-3.5 w-3.5" /> },
    error: { label: 'Error', className: 'bg-red-500/15 text-red-400 border-red-500/30', icon: <XCircle className="h-3.5 w-3.5" /> },
    skipped: { label: 'Skipped', className: 'bg-slate-500/15 text-slate-400 border-slate-500/30', icon: <MinusCircle className="h-3.5 w-3.5" /> },
    pending: { label: 'Pending', className: 'bg-amber-500/15 text-amber-400 border-amber-500/30', icon: <Clock className="h-3.5 w-3.5" /> },
    compliant: { label: 'Compliant', className: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
    'non-compliant': { label: 'Non-Compliant', className: 'bg-red-500/15 text-red-400 border-red-500/30', icon: <XCircle className="h-3.5 w-3.5" /> },
    partial: { label: 'Partial', className: 'bg-amber-500/15 text-amber-400 border-amber-500/30', icon: <AlertTriangle className="h-3.5 w-3.5" /> },
    active: { label: 'Active', className: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
    deprecated: { label: 'Deprecated', className: 'bg-slate-500/15 text-slate-400 border-slate-500/30', icon: <MinusCircle className="h-3.5 w-3.5" /> },
    experimental: { label: 'Experimental', className: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30', icon: <AlertTriangle className="h-3.5 w-3.5" /> },
};

interface StatusBadgeProps {
    status: StatusType;
    className?: string;
    showIcon?: boolean;
}

export function StatusBadge({ status, className, showIcon = true }: StatusBadgeProps) {
    const c = config[status] ?? config.pending;
    return (
        <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium', c.className, className)}>
            {showIcon && c.icon}
            {c.label}
        </span>
    );
}
