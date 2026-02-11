import { MetricCard } from '@/components/shared/MetricCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
    dashboardMetrics,
    algorithms,
    benchmarkResults,
    complianceReports,
    correctnessTests,
    performanceHistory,
    regressionAlerts,
} from '@/data/mock-data';
import {
    Layers,
    FlaskConical,
    Target,
    Gauge,
    AlertTriangle,
    Clock,
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

// ─── Performance Trend Data ────────────────────────────────────────
const trendData = performanceHistory
    .filter(h => h.parameterSet === 'ML-KEM-768' && h.operation === 'keygen')
    .map(h => ({ date: h.date.slice(5), avg: h.avgTimeMs, p95: h.p95TimeMs }));

// ─── Compliance Pie Data ───────────────────────────────────────────
const totalVectors = complianceReports.reduce((s, r) => s + r.totalVectors, 0);
const passedVectors = complianceReports.reduce((s, r) => s + r.passedVectors, 0);
const failedVectors = complianceReports.reduce((s, r) => s + r.failedVectors, 0);
const pieData = [
    { name: 'Passed', value: passedVectors, color: '#34d399' },
    { name: 'Failed', value: failedVectors, color: '#f87171' },
];

// ─── Recent Tests ──────────────────────────────────────────────────
const recentTests = correctnessTests.slice(0, 8);

export default function Dashboard() {
    return (
        <div className="space-y-6">
            {/* ── Metric Cards ──────────────────────────────────────── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                    title="Algorithms"
                    value={dashboardMetrics.totalAlgorithms}
                    subtitle={`${dashboardMetrics.totalParameterSets} param sets`}
                    icon={Layers}
                    iconColor="text-cyan-400"
                />
                <MetricCard
                    title="Tests Executed"
                    value={dashboardMetrics.totalTestsExecuted}
                    icon={FlaskConical}
                    trend={5.2}
                    trendLabel="vs previous run"
                    iconColor="text-violet-400"
                />
                <MetricCard
                    title="Overall Pass Rate"
                    value={`${dashboardMetrics.overallPassRate}%`}
                    icon={Target}
                    trend={0.3}
                    trendLabel="vs previous run"
                    iconColor="text-emerald-400"
                />
                <MetricCard
                    title="Avg Overhead"
                    value={`${dashboardMetrics.avgPerformanceOverhead}%`}
                    icon={Gauge}
                    trend={-1.2}
                    trendLabel="vs previous run"
                    invertTrend
                    iconColor="text-amber-400"
                />
            </div>

            {/* ── Charts Row ────────────────────────────────────────── */}
            <div className="grid gap-4 lg:grid-cols-3">
                {/* Performance Trend */}
                <Card className="col-span-2 border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Performance Trend — ML-KEM-768 KeyGen
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[260px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={trendData}>
                                    <defs>
                                        <linearGradient id="gradAvg" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="gradP95" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} unit=" ms" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
                                        labelStyle={{ color: '#94a3b8' }}
                                    />
                                    <Area type="monotone" dataKey="avg" stroke="#06b6d4" fill="url(#gradAvg)" strokeWidth={2} name="Avg" />
                                    <Area type="monotone" dataKey="p95" stroke="#8b5cf6" fill="url(#gradP95)" strokeWidth={1.5} strokeDasharray="4 2" name="P95" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Compliance Pie */}
                <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Compliance Status</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center">
                        <div className="h-[180px] w-[180px]">
                            <ResponsiveContainer>
                                <PieChart>
                                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value" strokeWidth={0}>
                                        {pieData.map(entry => (
                                            <Cell key={entry.name} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold">{passedVectors}/{totalVectors}</p>
                            <p className="text-xs text-muted-foreground">Test Vectors Passed</p>
                        </div>
                        <div className="mt-3 flex gap-4 text-xs">
                            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-400" />Passed</span>
                            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400" />Failed</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ── Algorithm Health & Alerts ─────────────────────────── */}
            <div className="grid gap-4 lg:grid-cols-3">
                {/* Algorithm Health */}
                {algorithms.map(algo => {
                    const compliance = complianceReports.find(c => c.algorithmFamily === algo.family);
                    const benchmarks = benchmarkResults.filter(b => b.algorithmFamily === algo.family);
                    const avgOverhead = benchmarks.length
                        ? +(benchmarks.reduce((s, b) => s + b.overheadPercent, 0) / benchmarks.length).toFixed(1)
                        : 0;
                    return (
                        <Card key={algo.id} className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.05]">
                            <CardContent className="p-5">
                                <div className="mb-3 flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold">{algo.family}</h3>
                                        <p className="text-xs text-muted-foreground">{algo.standard} · {algo.description}</p>
                                    </div>
                                    <StatusBadge status={compliance?.status ?? 'pending'} />
                                </div>
                                <div className="grid grid-cols-3 gap-3 text-center">
                                    <div className="rounded-lg bg-white/[0.04] p-2">
                                        <p className="text-lg font-bold">{algo.parameterSets.length}</p>
                                        <p className="text-[10px] text-muted-foreground">Param Sets</p>
                                    </div>
                                    <div className="rounded-lg bg-white/[0.04] p-2">
                                        <p className="text-lg font-bold">{compliance?.compliancePercent ?? '—'}%</p>
                                        <p className="text-[10px] text-muted-foreground">Compliance</p>
                                    </div>
                                    <div className="rounded-lg bg-white/[0.04] p-2">
                                        <p className="text-lg font-bold">{avgOverhead}%</p>
                                        <p className="text-[10px] text-muted-foreground">Overhead</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* ── Regression Alerts ─────────────────────────────────── */}
            {regressionAlerts.length > 0 && (
                <Card className="border-amber-500/20 bg-amber-500/[0.04] backdrop-blur-xl">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-sm font-medium text-amber-400">
                            <AlertTriangle className="h-4 w-4" />
                            Regression Alerts ({regressionAlerts.length})
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        {regressionAlerts.map(alert => (
                            <div key={alert.id} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-4 py-3">
                                <div>
                                    <p className="text-sm font-medium">{alert.parameterSet} — {alert.operation}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {alert.previousAvgMs.toFixed(3)}ms → {alert.currentAvgMs.toFixed(3)}ms
                                    </p>
                                </div>
                                <div className="text-right">
                                    <span className="text-sm font-semibold text-amber-400">+{alert.changePercent}%</span>
                                    <p className="text-[10px] text-muted-foreground">Threshold: {alert.threshold}%</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            )}

            {/* ── Recent Tests Table ────────────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        Recent Correctness Tests
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="border-white/[0.06] hover:bg-transparent">
                                <TableHead className="text-xs">Test Name</TableHead>
                                <TableHead className="text-xs">Algorithm</TableHead>
                                <TableHead className="text-xs">Category</TableHead>
                                <TableHead className="text-xs">Time</TableHead>
                                <TableHead className="text-xs">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentTests.map(test => (
                                <TableRow key={test.id} className="border-white/[0.04] hover:bg-white/[0.03]">
                                    <TableCell className="text-sm font-medium">{test.name}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{test.parameterSet}</TableCell>
                                    <TableCell className="text-sm capitalize text-muted-foreground">{test.category}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{test.executionTimeMs}ms</TableCell>
                                    <TableCell><StatusBadge status={test.status} /></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
