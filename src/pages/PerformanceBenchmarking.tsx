import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { MetricCard } from '@/components/shared/MetricCard';
import { benchmarkResults, performanceHistory, regressionAlerts, algorithms } from '@/data/mock-data';
import type { AlgorithmFamily, OperationType } from '@/types';
import { Gauge, Clock, Cpu, HardDrive, AlertTriangle } from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
    LineChart,
    Line,
    AreaChart,
    Area,
} from 'recharts';

export default function PerformanceBenchmarking() {
    const [selectedFamily, setSelectedFamily] = useState<AlgorithmFamily | 'all'>('all');
    const [selectedOp, setSelectedOp] = useState<OperationType | 'all'>('all');

    const filtered = useMemo(() => {
        return benchmarkResults.filter(b => {
            if (selectedFamily !== 'all' && b.algorithmFamily !== selectedFamily) return false;
            if (selectedOp !== 'all' && b.operation !== selectedOp) return false;
            return true;
        });
    }, [selectedFamily, selectedOp]);

    // Comparison data: wrapper vs bare-bone
    const comparisonData = useMemo(() => {
        return filtered.map(b => ({
            name: `${b.parameterSet}\n${b.operation}`,
            label: `${b.parameterSet} (${b.operation})`,
            wrapper: b.wrapperTimeMs,
            barebone: b.bareBoneTimeMs,
            overhead: b.overheadPercent,
        }));
    }, [filtered]);

    // Memory data
    const memoryData = useMemo(() => {
        return filtered.map(b => ({
            name: `${b.parameterSet} (${b.operation})`,
            memory: b.memoryUsageKb,
            cpu: b.cpuUtilization,
        }));
    }, [filtered]);

    // Trend data
    const trendFilter = selectedFamily !== 'all' ? selectedFamily : 'ML-KEM';
    const trendData = useMemo(() => {
        const history = performanceHistory.filter(h => h.algorithmFamily === trendFilter);
        const grouped: Record<string, { date: string;[k: string]: number | string }> = {};
        history.forEach(h => {
            if (!grouped[h.date]) grouped[h.date] = { date: h.date.slice(5) };
            grouped[h.date][`${h.operation}_avg`] = h.avgTimeMs;
            grouped[h.date][`${h.operation}_p95`] = h.p95TimeMs;
        });
        return Object.values(grouped);
    }, [trendFilter]);

    const avgOverhead = filtered.length
        ? +(filtered.reduce((s, b) => s + b.overheadPercent, 0) / filtered.length).toFixed(1) : 0;
    const avgTime = filtered.length
        ? +(filtered.reduce((s, b) => s + b.wrapperTimeMs, 0) / filtered.length).toFixed(3) : 0;
    const maxMemory = filtered.length
        ? Math.max(...filtered.map(b => b.memoryUsageKb)) : 0;

    return (
        <div className="space-y-6">
            {/* ── Filters ────────────────────────────────────────────── */}
            <div className="flex flex-wrap gap-3">
                <Select value={selectedFamily} onValueChange={(v) => setSelectedFamily(v as AlgorithmFamily | 'all')}>
                    <SelectTrigger className="w-48 border-white/[0.08] bg-white/[0.03]">
                        <SelectValue placeholder="All Algorithms" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Algorithms</SelectItem>
                        {algorithms.map(a => (
                            <SelectItem key={a.id} value={a.family}>{a.family}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Select value={selectedOp} onValueChange={(v) => setSelectedOp(v as OperationType | 'all')}>
                    <SelectTrigger className="w-48 border-white/[0.08] bg-white/[0.03]">
                        <SelectValue placeholder="All Operations" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Operations</SelectItem>
                        <SelectItem value="keygen">Key Generation</SelectItem>
                        <SelectItem value="sign">Sign</SelectItem>
                        <SelectItem value="verify">Verify</SelectItem>
                        <SelectItem value="encapsulate">Encapsulate</SelectItem>
                        <SelectItem value="decapsulate">Decapsulate</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* ── Metric Cards ────────────────────────────────────────── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard title="Avg Overhead" value={`${avgOverhead}%`} icon={Gauge} iconColor="text-amber-400" />
                <MetricCard title="Avg Execution Time" value={`${avgTime}ms`} icon={Clock} iconColor="text-cyan-400" />
                <MetricCard title="Peak Memory" value={`${(maxMemory / 1024).toFixed(1)}MB`} icon={HardDrive} iconColor="text-violet-400" />
                <MetricCard title="Regressions" value={regressionAlerts.length} icon={AlertTriangle} iconColor="text-red-400" />
            </div>

            {/* ── Comparison Chart ────────────────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Wrapper vs Bare-bone Performance (ms)</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-[320px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={comparisonData} layout="vertical" margin={{ left: 120 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} unit=" ms" axisLine={false} tickLine={false} />
                                <YAxis type="category" dataKey="label" tick={{ fontSize: 10, fill: '#94a3b8' }} width={120} axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
                                    formatter={(value: number, name: string) => [`${value.toFixed(3)} ms`, name === 'wrapper' ? 'SDK Wrapper' : 'Bare-bone']}
                                />
                                <Legend wrapperStyle={{ fontSize: 12 }} />
                                <Bar dataKey="barebone" name="Bare-bone" fill="#06b6d4" radius={[0, 4, 4, 0]} barSize={14} />
                                <Bar dataKey="wrapper" name="SDK Wrapper" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            {/* ── Memory & Resource Chart ─────────────────────────────── */}
            <div className="grid gap-4 lg:grid-cols-2">
                <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <HardDrive className="h-4 w-4" /> Memory Usage (KB)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[240px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={memoryData}>
                                    <defs>
                                        <linearGradient id="memGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                                    <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#94a3b8' }} tickLine={false} axisLine={false} interval={0} angle={-20} textAnchor="end" height={60} />
                                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
                                    <Area type="monotone" dataKey="memory" stroke="#8b5cf6" fill="url(#memGrad)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <Cpu className="h-4 w-4" /> CPU Utilization (%)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[240px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={memoryData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                                    <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#94a3b8' }} tickLine={false} axisLine={false} interval={0} angle={-20} textAnchor="end" height={60} />
                                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} domain={[0, 100]} />
                                    <Tooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
                                    <Bar dataKey="cpu" fill="#06b6d4" radius={[4, 4, 0, 0]} barSize={20} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ── Historical Trend ────────────────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        Historical Performance Trend — {trendFilter}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={trendData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} unit=" ms" />
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
                                <Legend wrapperStyle={{ fontSize: 12 }} />
                                <Line type="monotone" dataKey="keygen_avg" name="KeyGen Avg" stroke="#06b6d4" strokeWidth={2} dot={false} />
                                <Line type="monotone" dataKey="keygen_p95" name="KeyGen P95" stroke="#06b6d4" strokeWidth={1} strokeDasharray="4 2" dot={false} />
                                <Line type="monotone" dataKey="encapsulate_avg" name="Encaps Avg" stroke="#8b5cf6" strokeWidth={2} dot={false} />
                                <Line type="monotone" dataKey="sign_avg" name="Sign Avg" stroke="#f59e0b" strokeWidth={2} dot={false} />
                                <Line type="monotone" dataKey="verify_avg" name="Verify Avg" stroke="#34d399" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            {/* ── Regression Detection ────────────────────────────────── */}
            {regressionAlerts.length > 0 && (
                <Card className="border-amber-500/20 bg-amber-500/[0.04] backdrop-blur-xl">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-sm font-medium text-amber-400">
                            <AlertTriangle className="h-4 w-4" />
                            Regression Detection
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow className="border-white/[0.06] hover:bg-transparent">
                                    <TableHead className="text-xs">Algorithm</TableHead>
                                    <TableHead className="text-xs">Operation</TableHead>
                                    <TableHead className="text-xs">Previous</TableHead>
                                    <TableHead className="text-xs">Current</TableHead>
                                    <TableHead className="text-xs">Change</TableHead>
                                    <TableHead className="text-xs">Severity</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {regressionAlerts.map(a => (
                                    <TableRow key={a.id} className="border-white/[0.04]">
                                        <TableCell className="text-sm font-medium">{a.parameterSet}</TableCell>
                                        <TableCell className="text-sm capitalize">{a.operation}</TableCell>
                                        <TableCell className="text-sm">{a.previousAvgMs.toFixed(3)}ms</TableCell>
                                        <TableCell className="text-sm">{a.currentAvgMs.toFixed(3)}ms</TableCell>
                                        <TableCell className="text-sm font-semibold text-amber-400">+{a.changePercent}%</TableCell>
                                        <TableCell><StatusBadge status={a.severity === 'medium' ? 'partial' : a.severity === 'high' ? 'fail' : 'pass'} /></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            )}

            {/* ── Detailed Results Table ──────────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        Benchmark Results ({filtered.length})
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="border-white/[0.06] hover:bg-transparent">
                                <TableHead className="text-xs">Parameter Set</TableHead>
                                <TableHead className="text-xs">Operation</TableHead>
                                <TableHead className="text-xs">Wrapper (ms)</TableHead>
                                <TableHead className="text-xs">Bare-bone (ms)</TableHead>
                                <TableHead className="text-xs">Overhead</TableHead>
                                <TableHead className="text-xs">Memory (KB)</TableHead>
                                <TableHead className="text-xs">CPU %</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.map(b => (
                                <TableRow key={b.id} className="border-white/[0.04] hover:bg-white/[0.03]">
                                    <TableCell className="text-sm font-medium">{b.parameterSet}</TableCell>
                                    <TableCell className="text-sm capitalize">{b.operation}</TableCell>
                                    <TableCell className="text-sm">{b.wrapperTimeMs.toFixed(3)}</TableCell>
                                    <TableCell className="text-sm">{b.bareBoneTimeMs.toFixed(3)}</TableCell>
                                    <TableCell className={`text-sm font-semibold ${b.overheadPercent > 20 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                        {b.overheadPercent.toFixed(1)}%
                                    </TableCell>
                                    <TableCell className="text-sm">{b.memoryUsageKb.toLocaleString()}</TableCell>
                                    <TableCell className="text-sm">{b.cpuUtilization}%</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
