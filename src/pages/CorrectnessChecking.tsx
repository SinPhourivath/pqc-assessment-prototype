import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { MetricCard } from '@/components/shared/MetricCard';
import { correctnessTests, correctnessTestSuites, algorithms } from '@/data/mock-data';
import type { AlgorithmFamily, TestCategory } from '@/types';
import { CheckSquare, FlaskConical, GitBranch, AlertOctagon, FileCode2 } from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';

export default function CorrectnessChecking() {
    const [selectedFamily, setSelectedFamily] = useState<AlgorithmFamily | 'all'>('all');
    const [selectedCategory, setSelectedCategory] = useState<TestCategory | 'all'>('all');

    const filteredTests = useMemo(() => {
        return correctnessTests.filter(t => {
            if (selectedFamily !== 'all' && t.algorithmFamily !== selectedFamily) return false;
            if (selectedCategory !== 'all' && t.category !== selectedCategory) return false;
            return true;
        });
    }, [selectedFamily, selectedCategory]);

    const totalTests = filteredTests.length;
    const passedTests = filteredTests.filter(t => t.status === 'pass').length;
    const failedTests = filteredTests.filter(t => t.status === 'fail').length;
    const passRate = totalTests ? +(passedTests / totalTests * 100).toFixed(1) : 0;

    // Suite chart data
    const suiteChartData = correctnessTestSuites.map(s => ({
        name: s.name.replace(' Tests', ''),
        passed: s.passed,
        failed: s.failed,
        skipped: s.skipped,
        total: s.totalTests,
    }));

    // Coverage by algorithm
    const coverageByAlgo = algorithms.map(a => {
        const tests = correctnessTests.filter(t => t.algorithmFamily === a.family);
        const passed = tests.filter(t => t.status === 'pass').length;
        return {
            name: a.family,
            total: tests.length,
            passed,
            percentage: tests.length ? Math.round(passed / tests.length * 100) : 0,
        };
    });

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
                <Select value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as TestCategory | 'all')}>
                    <SelectTrigger className="w-48 border-white/[0.08] bg-white/[0.03]">
                        <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="integration">Integration</SelectItem>
                        <SelectItem value="regression">Regression</SelectItem>
                        <SelectItem value="error-handling">Error Handling</SelectItem>
                        <SelectItem value="serialization">Serialization</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* ── Metric Cards ────────────────────────────────────────── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard title="Total Tests" value={totalTests} icon={FlaskConical} iconColor="text-cyan-400" />
                <MetricCard title="Passed" value={passedTests} icon={CheckSquare} iconColor="text-emerald-400" />
                <MetricCard title="Failed" value={failedTests} icon={AlertOctagon} iconColor="text-red-400" />
                <MetricCard title="Pass Rate" value={`${passRate}%`} icon={GitBranch} iconColor="text-violet-400" />
            </div>

            {/* ── Test Suite Overview & Coverage ───────────────────────── */}
            <div className="grid gap-4 lg:grid-cols-2">
                {/* Suite Results Chart */}
                <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Test Suite Results</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[240px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={suiteChartData} layout="vertical" margin={{ left: 80 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                                    <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={80} />
                                    <Tooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
                                    <Bar dataKey="passed" name="Passed" stackId="a" fill="#34d399" radius={[0, 0, 0, 0]} barSize={20} />
                                    <Bar dataKey="failed" name="Failed" stackId="a" fill="#f87171" radius={[0, 4, 4, 0]} barSize={20} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Coverage by Algorithm */}
                <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Test Coverage by Algorithm</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        {coverageByAlgo.map(a => (
                            <div key={a.name}>
                                <div className="mb-1.5 flex items-center justify-between text-sm">
                                    <span className="font-medium">{a.name}</span>
                                    <span className="text-muted-foreground">{a.passed}/{a.total} tests · {a.percentage}%</span>
                                </div>
                                <Progress value={a.percentage} className="h-2.5 bg-white/[0.06]" />
                            </div>
                        ))}

                        {/* Overall coverage */}
                        <div className="mt-6 rounded-lg bg-white/[0.04] p-4 text-center">
                            <p className="text-3xl font-bold">{passRate}%</p>
                            <p className="text-sm text-muted-foreground">Overall Test Pass Rate</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* ── Tabbed Test Results ──────────────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <FileCode2 className="h-4 w-4" />
                        Test Results ({filteredTests.length})
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="all" className="w-full">
                        <TabsList className="mb-4 bg-white/[0.04]">
                            <TabsTrigger value="all">All</TabsTrigger>
                            <TabsTrigger value="integration">Integration</TabsTrigger>
                            <TabsTrigger value="regression">Regression</TabsTrigger>
                            <TabsTrigger value="error-handling">Error Handling</TabsTrigger>
                            <TabsTrigger value="serialization">Serialization</TabsTrigger>
                        </TabsList>

                        {['all', 'integration', 'regression', 'error-handling', 'serialization'].map(tab => (
                            <TabsContent key={tab} value={tab}>
                                <Table>
                                    <TableHeader>
                                        <TableRow className="border-white/[0.06] hover:bg-transparent">
                                            <TableHead className="text-xs">Test Name</TableHead>
                                            <TableHead className="text-xs">Algorithm</TableHead>
                                            <TableHead className="text-xs">Param Set</TableHead>
                                            <TableHead className="text-xs">Time (ms)</TableHead>
                                            <TableHead className="text-xs">Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredTests
                                            .filter(t => tab === 'all' || t.category === tab)
                                            .map(t => (
                                                <TableRow key={t.id} className="border-white/[0.04] hover:bg-white/[0.03]">
                                                    <TableCell className="text-sm font-medium">{t.name}</TableCell>
                                                    <TableCell className="text-sm">{t.algorithmFamily}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground">{t.parameterSet}</TableCell>
                                                    <TableCell className="text-sm">{t.executionTimeMs}ms</TableCell>
                                                    <TableCell>
                                                        <StatusBadge status={t.status} />
                                                        {t.errorMessage && (
                                                            <p className="mt-1 text-xs text-red-400">{t.errorMessage}</p>
                                                        )}
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                    </TableBody>
                                </Table>
                            </TabsContent>
                        ))}
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
