import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import type { LucideIcon } from 'lucide-react';
import { TrendIndicator } from '@/components/shared/TrendIndicator';

interface MetricCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: LucideIcon;
    trend?: number;
    trendLabel?: string;
    invertTrend?: boolean;
    iconColor?: string;
    className?: string;
}

export function MetricCard({
    title, value, subtitle, icon: Icon, trend, trendLabel, invertTrend, iconColor = 'text-cyan-400', className,
}: MetricCardProps) {
    return (
        <Card className={cn('relative overflow-hidden border-white/[0.06] bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.05] hover:shadow-lg hover:shadow-cyan-500/5', className)}>
            <CardContent className="p-6">
                <div className="flex items-start justify-between">
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">{title}</p>
                        <div className="flex items-baseline gap-2">
                            <p className="text-3xl font-bold tracking-tight">{value}</p>
                            {subtitle && <span className="text-sm text-muted-foreground">{subtitle}</span>}
                        </div>
                        {trend !== undefined && (
                            <div className="flex items-center gap-2">
                                <TrendIndicator value={trend} invertColors={invertTrend} />
                                {trendLabel && <span className="text-xs text-muted-foreground">{trendLabel}</span>}
                            </div>
                        )}
                    </div>
                    <div className={cn('rounded-xl bg-white/[0.06] p-3', iconColor)}>
                        <Icon className="h-6 w-6" />
                    </div>
                </div>
            </CardContent>
            {/* Subtle glow effect */}
            <div className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-cyan-500/10 to-transparent blur-2xl" />
        </Card>
    );
}
