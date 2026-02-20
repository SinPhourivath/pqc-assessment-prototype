import { useState, useCallback, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { MetricCard } from '@/components/shared/MetricCard';
import {
    Scan,
    ShieldCheck,
    ShieldAlert,
    XCircle,
    Globe,
    ChevronDown,
    ChevronRight,
    Loader2,
    Trash2,
    CheckCircle2,
    AlertTriangle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { inspectUrls, parseUrlInput } from '@/lib/tls-inspection';
import type { TlsInspectionResult } from '@/types';

export default function TlsInspection() {
    const [urlInput, setUrlInput] = useState('');
    const [results, setResults] = useState<TlsInspectionResult[]>([]);
    const [isInspecting, setIsInspecting] = useState(false);
    const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
    const abortRef = useRef(false);

    const handleInspect = useCallback(async () => {
        const urls = parseUrlInput(urlInput);
        if (urls.length === 0) return;

        setResults([]);
        setExpandedRows(new Set());
        setIsInspecting(true);
        abortRef.current = false;

        // Set all URLs as pending first
        const pending: TlsInspectionResult[] = urls.map(url => ({
            url,
            tlsVersion: '',
            cipherSuite: '',
            keyExchangeAlgorithm: '',
            signatureAlgorithm: '',
            certificateIssuer: '',
            certificateExpiry: '',
            isPqcSupported: false,
            pqcMechanism: null,
            inspectedAt: '',
            status: 'pending' as const,
        }));
        setResults([...pending]);

        let idx = 0;
        for await (const result of inspectUrls(urls)) {
            if (abortRef.current) break;
            const currentIdx = idx;
            setResults(prev => {
                const next = [...prev];
                next[currentIdx] = result;
                return next;
            });
            idx++;
        }

        setIsInspecting(false);
    }, [urlInput]);

    const handleClear = useCallback(() => {
        abortRef.current = true;
        setUrlInput('');
        setResults([]);
        setExpandedRows(new Set());
        setIsInspecting(false);
    }, []);

    const toggleRow = useCallback((idx: number) => {
        setExpandedRows(prev => {
            const next = new Set(prev);
            if (next.has(idx)) next.delete(idx);
            else next.add(idx);
            return next;
        });
    }, []);

    // Metrics
    const completed = results.filter(r => r.status === 'success');
    const pqcReady = completed.filter(r => r.isPqcSupported).length;
    const classicOnly = completed.filter(r => !r.isPqcSupported).length;
    const failed = results.filter(r => r.status === 'error').length;
    const urlCount = parseUrlInput(urlInput).length;

    return (
        <div className="space-y-6">
            {/* ── URL Input Card ──────────────────────────────────── */}
            <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <Globe className="h-4 w-4" />
                        Enter URLs to Inspect
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="relative">
                        <textarea
                            id="tls-url-input"
                            value={urlInput}
                            onChange={e => setUrlInput(e.target.value)}
                            placeholder={
                                'Enter one URL per line, e.g.:\nhttps://google.com\nhttps://cloudflare.com\nhttps://github.com\n\nYou can also paste a comma-separated list.'
                            }
                            rows={5}
                            disabled={isInspecting}
                            className={cn(
                                'w-full resize-none rounded-lg border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm',
                                'placeholder:text-muted-foreground/50 focus:border-cyan-500/40 focus:outline-none focus:ring-1 focus:ring-cyan-500/20',
                                'transition-colors duration-200 font-mono',
                                isInspecting && 'opacity-50 cursor-not-allowed'
                            )}
                        />
                        {urlCount > 0 && (
                            <span className="absolute bottom-3 right-3 rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                                {urlCount} URL{urlCount !== 1 ? 's' : ''}
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-3">
                        <Button
                            id="tls-inspect-btn"
                            onClick={handleInspect}
                            disabled={isInspecting || urlCount === 0}
                            className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-500/20 transition-all duration-200"
                        >
                            {isInspecting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Inspecting…
                                </>
                            ) : (
                                <>
                                    <Scan className="mr-2 h-4 w-4" />
                                    Inspect Handshake
                                </>
                            )}
                        </Button>
                        <Button
                            id="tls-clear-btn"
                            variant="ghost"
                            onClick={handleClear}
                            disabled={urlInput === '' && results.length === 0}
                            className="text-muted-foreground hover:text-foreground"
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Clear
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* ── Summary Metric Cards ────────────────────────────── */}
            {results.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <MetricCard
                        title="Total Inspected"
                        value={completed.length + failed}
                        subtitle={`of ${results.length}`}
                        icon={Scan}
                        iconColor="text-cyan-400"
                    />
                    <MetricCard
                        title="PQC Ready"
                        value={pqcReady}
                        icon={ShieldCheck}
                        iconColor="text-emerald-400"
                    />
                    <MetricCard
                        title="Classic Only"
                        value={classicOnly}
                        icon={ShieldAlert}
                        iconColor="text-amber-400"
                    />
                    <MetricCard
                        title="Failed"
                        value={failed}
                        icon={XCircle}
                        iconColor="text-red-400"
                    />
                </div>
            )}

            {/* ── Results Table ────────────────────────────────────── */}
            {results.length > 0 && (
                <Card className="border-white/[0.06] bg-white/[0.03] backdrop-blur-xl">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Inspection Results
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow className="border-white/[0.06] hover:bg-transparent">
                                    <TableHead className="w-8 text-xs" />
                                    <TableHead className="text-xs">URL</TableHead>
                                    <TableHead className="text-xs">TLS Version</TableHead>
                                    <TableHead className="text-xs">Cipher Suite</TableHead>
                                    <TableHead className="text-xs">Key Exchange</TableHead>
                                    <TableHead className="text-xs">PQC Status</TableHead>
                                    <TableHead className="text-xs">Certificate Issuer</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {results.map((result, idx) => (
                                    <ResultRow
                                        key={idx}
                                        result={result}
                                        idx={idx}
                                        expanded={expandedRows.has(idx)}
                                        onToggle={() => toggleRow(idx)}
                                    />
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}

// ─── PQC Status Badge ─────────────────────────────────────────────
function PqcBadge({ result }: { result: TlsInspectionResult }) {
    if (result.status === 'pending' || result.status === 'inspecting') {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-500/30 bg-slate-500/15 px-2.5 py-0.5 text-xs font-medium text-slate-400">
                <Loader2 className="h-3 w-3 animate-spin" />
                Pending
            </span>
        );
    }
    if (result.status === 'error') {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/15 px-2.5 py-0.5 text-xs font-medium text-red-400">
                <XCircle className="h-3.5 w-3.5" />
                Error
            </span>
        );
    }
    if (result.isPqcSupported) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                PQC Ready
            </span>
        );
    }
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-400">
            <AlertTriangle className="h-3.5 w-3.5" />
            Classic
        </span>
    );
}

// ─── Result Row with expandable details ───────────────────────────
interface ResultRowProps {
    result: TlsInspectionResult;
    idx: number;
    expanded: boolean;
    onToggle: () => void;
}

function ResultRow({ result, idx, expanded, onToggle }: ResultRowProps) {
    const isClickable = result.status === 'success';
    const isPending = result.status === 'pending' || result.status === 'inspecting';

    return (
        <>
            <TableRow
                className={cn(
                    'border-white/[0.04] transition-colors duration-150',
                    isClickable && 'cursor-pointer hover:bg-white/[0.04]',
                    isPending && 'opacity-50',
                    result.status === 'error' && 'opacity-70'
                )}
                onClick={isClickable ? onToggle : undefined}
            >
                <TableCell className="w-8 px-2">
                    {isClickable ? (
                        expanded ? (
                            <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        ) : (
                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )
                    ) : isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
                    ) : null}
                </TableCell>
                <TableCell className="max-w-[200px] truncate text-sm font-medium font-mono">
                    {result.url}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                    {result.tlsVersion || '—'}
                </TableCell>
                <TableCell className="max-w-[180px] truncate text-sm text-muted-foreground font-mono text-[13px]">
                    {result.cipherSuite || '—'}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground font-mono text-[13px]">
                    {result.keyExchangeAlgorithm || '—'}
                </TableCell>
                <TableCell>
                    <PqcBadge result={result} />
                </TableCell>
                <TableCell className="max-w-[160px] truncate text-sm text-muted-foreground">
                    {result.certificateIssuer || '—'}
                </TableCell>
            </TableRow>

            {/* Expanded detail row */}
            {expanded && result.status === 'success' && (
                <TableRow className="border-white/[0.04] bg-white/[0.02]" key={`detail-${idx}`}>
                    <TableCell colSpan={7} className="px-6 py-4">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <DetailItem label="Signature Algorithm" value={result.signatureAlgorithm} />
                            <DetailItem label="Certificate Expiry" value={result.certificateExpiry} />
                            <DetailItem
                                label="PQC Mechanism"
                                value={result.pqcMechanism ?? 'None'}
                                highlight={!!result.pqcMechanism}
                            />
                            <DetailItem
                                label="Inspected At"
                                value={new Date(result.inspectedAt).toLocaleTimeString()}
                            />
                        </div>
                        {result.isPqcSupported && (
                            <div className="mt-3 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-2.5">
                                <p className="text-xs font-medium text-emerald-400">
                                    ✓ This endpoint negotiates a post-quantum hybrid key exchange ({result.pqcMechanism}).
                                    The connection is protected against harvest-now-decrypt-later attacks.
                                </p>
                            </div>
                        )}
                        {!result.isPqcSupported && (
                            <div className="mt-3 rounded-lg border border-amber-500/20 bg-amber-500/[0.06] px-4 py-2.5">
                                <p className="text-xs font-medium text-amber-400">
                                    ⚠ This endpoint uses classical key exchange only. It may be vulnerable to future
                                    quantum-capable adversaries performing harvest-now-decrypt-later attacks.
                                </p>
                            </div>
                        )}

                    </TableCell>
                </TableRow>
            )}
        </>
    );
}

function DetailItem({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
    return (
        <div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
            <p className={cn('mt-0.5 text-sm font-medium', highlight && 'text-emerald-400')}>{value}</p>
        </div>
    );
}
