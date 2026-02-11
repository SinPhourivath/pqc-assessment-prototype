import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface TrendIndicatorProps {
    value: number;         // positive = up, negative = down, 0 = flat
    suffix?: string;
    invertColors?: boolean; // true = up is bad (e.g. latency), false = up is good
    className?: string;
}

export function TrendIndicator({ value, suffix = '%', invertColors = false, className }: TrendIndicatorProps) {
    const isPositive = value > 0;
    const isNeutral = value === 0;

    let colorClass: string;
    if (isNeutral) {
        colorClass = 'text-slate-400';
    } else if (invertColors) {
        colorClass = isPositive ? 'text-red-400' : 'text-emerald-400';
    } else {
        colorClass = isPositive ? 'text-emerald-400' : 'text-red-400';
    }

    const Icon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown;

    return (
        <span className={cn('inline-flex items-center gap-1 text-xs font-medium', colorClass, className)}>
            <Icon className="h-3.5 w-3.5" />
            {isPositive ? '+' : ''}{value.toFixed(1)}{suffix}
        </span>
    );
}
