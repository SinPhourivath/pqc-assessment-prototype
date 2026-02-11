import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import { Settings2, Save, RefreshCw, Clock, Server, FileOutput, Shield } from 'lucide-react';
import { defaultThresholds } from '@/data/mock-data';
import { Separator } from '@/components/ui/separator';

export default function Settings() {
    const [thresholds, setThresholds] = useState(defaultThresholds.map(t => ({ ...t })));

    const updateThreshold = (index: number, field: string, value: string) => {
        setThresholds(prev => {
            const next = [...prev];
            next[index] = { ...next[index], [field]: parseFloat(value) || 0 };
            return next;
        });
    };

    return (
        <div className="space-y-6">
            {/* ── SDK Info ─────────────────────────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm font-medium">
                        <Shield className="h-4 w-4 text-cyan-400" />
                        SDK & Library Information
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="rounded-lg bg-white/[0.04] p-4">
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">SDK Version</p>
                            <p className="mt-1 text-xl font-bold text-cyan-400">v2.1.0</p>
                            <Badge variant="secondary" className="mt-2 text-[10px]">Latest</Badge>
                        </div>
                        <div className="rounded-lg bg-white/[0.04] p-4">
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">OpenSSL</p>
                            <p className="mt-1 text-xl font-bold">3.4.1</p>
                            <Badge variant="secondary" className="mt-2 text-[10px]">Stable</Badge>
                        </div>
                        <div className="rounded-lg bg-white/[0.04] p-4">
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">OQS Library</p>
                            <p className="mt-1 text-xl font-bold">0.12.0</p>
                            <Badge variant="secondary" className="mt-2 text-[10px]">Stable</Badge>
                        </div>
                        <div className="rounded-lg bg-white/[0.04] p-4">
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">JVM Runtime</p>
                            <p className="mt-1 text-xl font-bold">21.0.4</p>
                            <Badge variant="secondary" className="mt-2 text-[10px]">LTS</Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* ── Regression Thresholds ────────────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2 text-sm font-medium">
                            <Settings2 className="h-4 w-4 text-amber-400" />
                            Regression Detection Thresholds
                        </CardTitle>
                        <div className="flex gap-2">
                            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
                                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                                Reset Defaults
                            </Button>
                            <Button size="sm" className="bg-cyan-600 text-xs text-white hover:bg-cyan-700">
                                <Save className="mr-1.5 h-3.5 w-3.5" />
                                Save Changes
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {/* Table Header */}
                        <div className="grid grid-cols-6 gap-3 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            <span>Algorithm</span>
                            <span>Operation</span>
                            <span>Max Time (ms)</span>
                            <span>Max Overhead %</span>
                            <span>Max Memory (KB)</span>
                            <span>Regression %</span>
                        </div>
                        <Separator className="bg-white/[0.06]" />
                        {thresholds.map((t, i) => (
                            <div key={`${t.algorithmFamily}-${t.operation}`} className="grid grid-cols-6 gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white/[0.03]">
                                <div className="flex items-center text-sm font-medium">{t.algorithmFamily}</div>
                                <div className="flex items-center text-sm capitalize text-muted-foreground">{t.operation}</div>
                                <Input
                                    type="number"
                                    step="0.1"
                                    value={t.maxTimeMs}
                                    onChange={(e) => updateThreshold(i, 'maxTimeMs', e.target.value)}
                                    className="h-8 border-white/[0.08] bg-white/[0.03] text-sm"
                                />
                                <Input
                                    type="number"
                                    step="1"
                                    value={t.maxOverheadPercent}
                                    onChange={(e) => updateThreshold(i, 'maxOverheadPercent', e.target.value)}
                                    className="h-8 border-white/[0.08] bg-white/[0.03] text-sm"
                                />
                                <Input
                                    type="number"
                                    step="1024"
                                    value={t.maxMemoryKb}
                                    onChange={(e) => updateThreshold(i, 'maxMemoryKb', e.target.value)}
                                    className="h-8 border-white/[0.08] bg-white/[0.03] text-sm"
                                />
                                <Input
                                    type="number"
                                    step="1"
                                    value={t.regressionThresholdPercent}
                                    onChange={(e) => updateThreshold(i, 'regressionThresholdPercent', e.target.value)}
                                    className="h-8 border-white/[0.08] bg-white/[0.03] text-sm"
                                />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* ── Test Scheduling ─────────────────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm font-medium">
                        <Clock className="h-4 w-4 text-violet-400" />
                        Test Scheduling
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Benchmark Frequency</label>
                            <Select defaultValue="daily">
                                <SelectTrigger className="border-white/[0.08] bg-white/[0.03]">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="hourly">Every Hour</SelectItem>
                                    <SelectItem value="daily">Daily</SelectItem>
                                    <SelectItem value="weekly">Weekly</SelectItem>
                                    <SelectItem value="on-commit">On Commit</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Test Vector Validation</label>
                            <Select defaultValue="daily">
                                <SelectTrigger className="border-white/[0.08] bg-white/[0.03]">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="daily">Daily</SelectItem>
                                    <SelectItem value="weekly">Weekly</SelectItem>
                                    <SelectItem value="on-release">On SDK Release</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Benchmark Iterations</label>
                            <Input type="number" defaultValue={10000} className="border-white/[0.08] bg-white/[0.03]" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* ── Export & Reporting ───────────────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm font-medium">
                        <FileOutput className="h-4 w-4 text-emerald-400" />
                        Export & Reporting
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Report Format</label>
                            <Select defaultValue="pdf">
                                <SelectTrigger className="border-white/[0.08] bg-white/[0.03]">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="pdf">PDF</SelectItem>
                                    <SelectItem value="html">HTML</SelectItem>
                                    <SelectItem value="json">JSON</SelectItem>
                                    <SelectItem value="csv">CSV</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Auto-Report Generation</label>
                            <Select defaultValue="on-failure">
                                <SelectTrigger className="border-white/[0.08] bg-white/[0.03]">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="always">After Every Run</SelectItem>
                                    <SelectItem value="on-failure">On Failure Only</SelectItem>
                                    <SelectItem value="manual">Manual Only</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Environment Label</label>
                            <Input defaultValue="staging" className="border-white/[0.08] bg-white/[0.03]" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* ── System Info ──────────────────────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm font-medium">
                        <Server className="h-4 w-4 text-slate-400" />
                        System Information
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm">
                        <div className="rounded-lg bg-white/[0.04] p-3">
                            <p className="text-xs text-muted-foreground">Operating System</p>
                            <p className="font-medium">Ubuntu 22.04 LTS</p>
                        </div>
                        <div className="rounded-lg bg-white/[0.04] p-3">
                            <p className="text-xs text-muted-foreground">Architecture</p>
                            <p className="font-medium">x86_64</p>
                        </div>
                        <div className="rounded-lg bg-white/[0.04] p-3">
                            <p className="text-xs text-muted-foreground">CPU Cores</p>
                            <p className="font-medium">16 cores @ 3.2GHz</p>
                        </div>
                        <div className="rounded-lg bg-white/[0.04] p-3">
                            <p className="text-xs text-muted-foreground">Total Memory</p>
                            <p className="font-medium">64 GB DDR5</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
