import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { MetricCard } from '@/components/shared/MetricCard';
import { testVectorResults, complianceReports, algorithms } from '@/data/mock-data';
import type { AlgorithmFamily } from '@/types';
import { ShieldCheck, FileCheck, AlertTriangle, Award, Download, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SecurityValidation() {
    const [selectedFamily, setSelectedFamily] = useState<AlgorithmFamily | 'all'>('all');

    const filteredVectors = useMemo(() => {
        if (selectedFamily === 'all') return testVectorResults;
        return testVectorResults.filter(v => v.algorithmFamily === selectedFamily);
    }, [selectedFamily]);

    const filteredReports = useMemo(() => {
        if (selectedFamily === 'all') return complianceReports;
        return complianceReports.filter(r => r.algorithmFamily === selectedFamily);
    }, [selectedFamily]);

    const totalVectors = filteredVectors.length;
    const passedVectors = filteredVectors.filter(v => v.status === 'pass').length;
    const failedVectors = filteredVectors.filter(v => v.status === 'fail').length;
    const allDeviations = filteredReports.flatMap(r => r.deviations);

    return (
        <div className="space-y-6">
            {/* ── Filter ──────────────────────────────────────────────── */}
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
            </div>

            {/* ── Metric Cards ────────────────────────────────────────── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard title="Total Vectors" value={totalVectors} icon={FileCheck} iconColor="text-cyan-400" />
                <MetricCard title="Vectors Passed" value={passedVectors} icon={ShieldCheck} iconColor="text-emerald-400" />
                <MetricCard title="Vectors Failed" value={failedVectors} icon={AlertTriangle} iconColor="text-red-400" />
                <MetricCard title="Deviations" value={allDeviations.length} icon={FileText} iconColor="text-amber-400" />
            </div>

            {/* ── Compliance Report Cards ─────────────────────────────── */}
            <div className="grid gap-4 lg:grid-cols-3">
                {filteredReports.map(report => (
                    <Card key={report.id} className="relative overflow-hidden border-white/[0.06] bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:border-white/[0.12]">
                        <CardContent className="p-6">
                            <div className="mb-4 flex items-start justify-between">
                                <div>
                                    <h3 className="text-lg font-semibold">{report.algorithmFamily}</h3>
                                    <p className="text-sm text-muted-foreground">{report.standard}</p>
                                </div>
                                <StatusBadge status={report.status} />
                            </div>

                            {/* Progress */}
                            <div className="mb-4 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Compliance</span>
                                    <span className="font-semibold">{report.compliancePercent}%</span>
                                </div>
                                <Progress
                                    value={report.compliancePercent}
                                    className="h-2 bg-white/[0.06]"
                                />
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-2 text-center">
                                <div className="rounded-lg bg-emerald-500/10 p-2">
                                    <p className="text-lg font-bold text-emerald-400">{report.passedVectors}</p>
                                    <p className="text-[10px] text-muted-foreground">Passed</p>
                                </div>
                                <div className="rounded-lg bg-red-500/10 p-2">
                                    <p className="text-lg font-bold text-red-400">{report.failedVectors}</p>
                                    <p className="text-[10px] text-muted-foreground">Failed</p>
                                </div>
                                <div className="rounded-lg bg-slate-500/10 p-2">
                                    <p className="text-lg font-bold text-slate-400">{report.skippedVectors}</p>
                                    <p className="text-[10px] text-muted-foreground">Skipped</p>
                                </div>
                            </div>

                            {/* Certificate badge */}
                            {report.status === 'compliant' && (
                                <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2">
                                    <Award className="h-5 w-5 text-emerald-400" />
                                    <div>
                                        <p className="text-xs font-semibold text-emerald-400">FIPS Compliant</p>
                                        <p className="text-[10px] text-muted-foreground">SDK v{report.sdkVersion} · {report.generatedAt.slice(0, 10)}</p>
                                    </div>
                                </div>
                            )}

                            {/* Export button */}
                            <Button variant="ghost" size="sm" className="mt-3 w-full text-xs text-muted-foreground hover:text-foreground">
                                <Download className="mr-2 h-3.5 w-3.5" />
                                Export Report
                            </Button>
                        </CardContent>

                        {/* Corner glow based on status */}
                        <div className={`pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full blur-2xl ${report.status === 'compliant' ? 'bg-emerald-500/10' : report.status === 'partial' ? 'bg-amber-500/10' : 'bg-red-500/10'}`} />
                    </Card>
                ))}
            </div>

            {/* ── Deviations ──────────────────────────────────────────── */}
            {allDeviations.length > 0 && (
                <Card className="border-red-500/20 bg-red-500/[0.03] backdrop-blur-xl">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-sm font-medium text-red-400">
                            <AlertTriangle className="h-4 w-4" />
                            Deviations from Standard ({allDeviations.length})
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {allDeviations.map(d => (
                            <div key={d.id} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-4">
                                <div className="mb-2 flex items-start justify-between">
                                    <div className="flex items-center gap-2">
                                        <StatusBadge status={d.severity === 'critical' ? 'fail' : d.severity === 'warning' ? 'partial' : 'pass'} />
                                        <span className="text-xs text-muted-foreground">Vector: {d.vectorId}</span>
                                    </div>
                                </div>
                                <p className="mb-2 text-sm">{d.description}</p>
                                <div className="rounded bg-white/[0.03] px-3 py-2">
                                    <p className="text-xs text-muted-foreground">Recommendation</p>
                                    <p className="text-sm text-cyan-400">{d.recommendation}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            )}

            {/* ── Test Vector Results Table ───────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        NIST/FIPS Test Vector Results ({filteredVectors.length})
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="border-white/[0.06] hover:bg-transparent">
                                <TableHead className="text-xs">Vector ID</TableHead>
                                <TableHead className="text-xs">Algorithm</TableHead>
                                <TableHead className="text-xs">Parameter Set</TableHead>
                                <TableHead className="text-xs">Operation</TableHead>
                                <TableHead className="text-xs">Source</TableHead>
                                <TableHead className="text-xs">Time (ms)</TableHead>
                                <TableHead className="text-xs">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredVectors.map(v => (
                                <TableRow key={v.id} className="border-white/[0.04] hover:bg-white/[0.03]">
                                    <TableCell className="font-mono text-xs">{v.vectorId}</TableCell>
                                    <TableCell className="text-sm">{v.algorithmFamily}</TableCell>
                                    <TableCell className="text-sm">{v.parameterSet}</TableCell>
                                    <TableCell className="text-sm capitalize">{v.operation}</TableCell>
                                    <TableCell className="text-xs text-muted-foreground">{v.source}</TableCell>
                                    <TableCell className="text-sm">{v.executionTimeMs.toFixed(3)}</TableCell>
                                    <TableCell><StatusBadge status={v.status} /></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
