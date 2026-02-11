import type {
    Algorithm,
    BenchmarkResult,
    PerformanceHistory,
    RegressionAlert,
    TestVectorResult,
    ComplianceReport,
    CorrectnessTest,
    CorrectnessTestSuite,
    DashboardMetrics,
    ThresholdConfig,
} from '@/types';

// ─── Algorithms ────────────────────────────────────────────────────
export const algorithms: Algorithm[] = [
    {
        id: 'ml-kem',
        family: 'ML-KEM',
        parameterSets: [
            { name: 'ML-KEM-512', securityLevel: 1, family: 'ML-KEM' },
            { name: 'ML-KEM-768', securityLevel: 3, family: 'ML-KEM' },
            { name: 'ML-KEM-1024', securityLevel: 5, family: 'ML-KEM' },
        ],
        description: 'Module-Lattice-Based Key Encapsulation Mechanism',
        standard: 'FIPS 203',
        status: 'active',
    },
    {
        id: 'ml-dsa',
        family: 'ML-DSA',
        parameterSets: [
            { name: 'ML-DSA-44', securityLevel: 2, family: 'ML-DSA' },
            { name: 'ML-DSA-65', securityLevel: 3, family: 'ML-DSA' },
            { name: 'ML-DSA-87', securityLevel: 5, family: 'ML-DSA' },
        ],
        description: 'Module-Lattice-Based Digital Signature Algorithm',
        standard: 'FIPS 204',
        status: 'active',
    },
    {
        id: 'slh-dsa',
        family: 'SLH-DSA',
        parameterSets: [
            { name: 'SLH-DSA-SHA2-128s', securityLevel: 1, family: 'SLH-DSA' },
            { name: 'SLH-DSA-SHA2-128f', securityLevel: 1, family: 'SLH-DSA' },
            { name: 'SLH-DSA-SHA2-256s', securityLevel: 5, family: 'SLH-DSA' },
        ],
        description: 'Stateless Hash-Based Digital Signature Algorithm',
        standard: 'FIPS 205',
        status: 'active',
    },
];

// ─── Benchmark Results ─────────────────────────────────────────────
const mkBench = (
    id: string,
    family: Algorithm['family'],
    paramSet: string,
    op: BenchmarkResult['operation'],
    wrapperMs: number,
    bareMs: number,
    memKb: number,
    cpu: number,
    date: string
): BenchmarkResult => ({
    id,
    algorithmFamily: family,
    parameterSet: paramSet,
    operation: op,
    wrapperTimeMs: wrapperMs,
    bareBoneTimeMs: bareMs,
    overheadPercent: +((wrapperMs - bareMs) / bareMs * 100).toFixed(1),
    memoryUsageKb: memKb,
    cpuUtilization: cpu,
    iterations: 10000,
    timestamp: date,
    sdkVersion: '2.1.0',
    libVersion: 'OQS 0.12.0 / OpenSSL 3.4.1',
});

export const benchmarkResults: BenchmarkResult[] = [
    mkBench('b1', 'ML-KEM', 'ML-KEM-512', 'keygen', 0.142, 0.118, 2048, 34, '2026-02-10T09:00:00Z'),
    mkBench('b2', 'ML-KEM', 'ML-KEM-512', 'encapsulate', 0.168, 0.139, 2560, 38, '2026-02-10T09:00:00Z'),
    mkBench('b3', 'ML-KEM', 'ML-KEM-512', 'decapsulate', 0.191, 0.162, 2560, 36, '2026-02-10T09:00:00Z'),
    mkBench('b4', 'ML-KEM', 'ML-KEM-768', 'keygen', 0.228, 0.191, 3072, 42, '2026-02-10T09:00:00Z'),
    mkBench('b5', 'ML-KEM', 'ML-KEM-768', 'encapsulate', 0.264, 0.224, 3584, 44, '2026-02-10T09:00:00Z'),
    mkBench('b6', 'ML-KEM', 'ML-KEM-768', 'decapsulate', 0.298, 0.254, 3584, 41, '2026-02-10T09:00:00Z'),
    mkBench('b7', 'ML-KEM', 'ML-KEM-1024', 'keygen', 0.341, 0.289, 4096, 52, '2026-02-10T09:00:00Z'),
    mkBench('b8', 'ML-KEM', 'ML-KEM-1024', 'encapsulate', 0.388, 0.331, 4608, 55, '2026-02-10T09:00:00Z'),
    mkBench('b9', 'ML-KEM', 'ML-KEM-1024', 'decapsulate', 0.432, 0.370, 4608, 51, '2026-02-10T09:00:00Z'),

    mkBench('b10', 'ML-DSA', 'ML-DSA-44', 'keygen', 0.312, 0.264, 3072, 45, '2026-02-10T09:00:00Z'),
    mkBench('b11', 'ML-DSA', 'ML-DSA-44', 'sign', 1.245, 1.062, 5120, 62, '2026-02-10T09:00:00Z'),
    mkBench('b12', 'ML-DSA', 'ML-DSA-44', 'verify', 0.384, 0.328, 3072, 38, '2026-02-10T09:00:00Z'),
    mkBench('b13', 'ML-DSA', 'ML-DSA-65', 'keygen', 0.498, 0.421, 4096, 52, '2026-02-10T09:00:00Z'),
    mkBench('b14', 'ML-DSA', 'ML-DSA-65', 'sign', 1.876, 1.604, 6144, 68, '2026-02-10T09:00:00Z'),
    mkBench('b15', 'ML-DSA', 'ML-DSA-65', 'verify', 0.542, 0.463, 4096, 44, '2026-02-10T09:00:00Z'),
    mkBench('b16', 'ML-DSA', 'ML-DSA-87', 'keygen', 0.724, 0.612, 5120, 58, '2026-02-10T09:00:00Z'),
    mkBench('b17', 'ML-DSA', 'ML-DSA-87', 'sign', 2.648, 2.268, 8192, 74, '2026-02-10T09:00:00Z'),
    mkBench('b18', 'ML-DSA', 'ML-DSA-87', 'verify', 0.798, 0.682, 5120, 50, '2026-02-10T09:00:00Z'),

    mkBench('b19', 'SLH-DSA', 'SLH-DSA-SHA2-128s', 'keygen', 1.234, 1.056, 4096, 48, '2026-02-10T09:00:00Z'),
    mkBench('b20', 'SLH-DSA', 'SLH-DSA-SHA2-128s', 'sign', 45.672, 39.180, 16384, 82, '2026-02-10T09:00:00Z'),
    mkBench('b21', 'SLH-DSA', 'SLH-DSA-SHA2-128s', 'verify', 2.134, 1.824, 4096, 42, '2026-02-10T09:00:00Z'),
    mkBench('b22', 'SLH-DSA', 'SLH-DSA-SHA2-128f', 'keygen', 0.456, 0.388, 4096, 44, '2026-02-10T09:00:00Z'),
    mkBench('b23', 'SLH-DSA', 'SLH-DSA-SHA2-128f', 'sign', 12.345, 10.568, 8192, 72, '2026-02-10T09:00:00Z'),
    mkBench('b24', 'SLH-DSA', 'SLH-DSA-SHA2-128f', 'verify', 0.789, 0.674, 4096, 40, '2026-02-10T09:00:00Z'),
    mkBench('b25', 'SLH-DSA', 'SLH-DSA-SHA2-256s', 'keygen', 3.456, 2.952, 8192, 56, '2026-02-10T09:00:00Z'),
    mkBench('b26', 'SLH-DSA', 'SLH-DSA-SHA2-256s', 'sign', 98.234, 84.012, 32768, 88, '2026-02-10T09:00:00Z'),
    mkBench('b27', 'SLH-DSA', 'SLH-DSA-SHA2-256s', 'verify', 4.567, 3.908, 8192, 48, '2026-02-10T09:00:00Z'),
];

// ─── Performance History (last 30 data points) ────────────────────
const generateHistory = (): PerformanceHistory[] => {
    const data: PerformanceHistory[] = [];
    const configs = [
        { family: 'ML-KEM' as const, ps: 'ML-KEM-768', op: 'keygen' as const, base: 0.22 },
        { family: 'ML-KEM' as const, ps: 'ML-KEM-768', op: 'encapsulate' as const, base: 0.26 },
        { family: 'ML-DSA' as const, ps: 'ML-DSA-65', op: 'sign' as const, base: 1.85 },
        { family: 'ML-DSA' as const, ps: 'ML-DSA-65', op: 'verify' as const, base: 0.53 },
        { family: 'SLH-DSA' as const, ps: 'SLH-DSA-SHA2-128f', op: 'sign' as const, base: 12.2 },
    ];
    for (let i = 29; i >= 0; i--) {
        const d = new Date(2026, 0, 12 + (29 - i));
        configs.forEach(c => {
            const jitter = 1 + (Math.sin(i * 0.7 + c.base) * 0.06);
            data.push({
                date: d.toISOString().slice(0, 10),
                algorithmFamily: c.family,
                parameterSet: c.ps,
                operation: c.op,
                avgTimeMs: +(c.base * jitter).toFixed(3),
                p95TimeMs: +(c.base * jitter * 1.15).toFixed(3),
                p99TimeMs: +(c.base * jitter * 1.35).toFixed(3),
                memoryKb: Math.round(3200 + Math.sin(i) * 200),
            });
        });
    }
    return data;
};
export const performanceHistory: PerformanceHistory[] = generateHistory();

// ─── Regression Alerts ─────────────────────────────────────────────
export const regressionAlerts: RegressionAlert[] = [
    {
        id: 'ra1',
        algorithmFamily: 'ML-DSA',
        parameterSet: 'ML-DSA-87',
        operation: 'sign',
        previousAvgMs: 2.412,
        currentAvgMs: 2.648,
        changePercent: 9.8,
        threshold: 10,
        severity: 'medium',
        detectedAt: '2026-02-10T09:15:00Z',
        sdkVersion: '2.1.0',
    },
    {
        id: 'ra2',
        algorithmFamily: 'SLH-DSA',
        parameterSet: 'SLH-DSA-SHA2-256s',
        operation: 'sign',
        previousAvgMs: 89.456,
        currentAvgMs: 98.234,
        changePercent: 9.8,
        threshold: 10,
        severity: 'medium',
        detectedAt: '2026-02-10T09:15:00Z',
        sdkVersion: '2.1.0',
    },
];

// ─── Test Vector Results ───────────────────────────────────────────
const mkVector = (
    id: string, vid: string, fam: Algorithm['family'], ps: string,
    op: TestVectorResult['operation'], status: TestVectorResult['status'],
    source: string
): TestVectorResult => ({
    id, vectorId: vid, algorithmFamily: fam, parameterSet: ps,
    operation: op, status,
    expectedOutput: status === 'pass' ? 'a3f8b2...matches' : status === 'fail' ? 'a3f8b2...expected' : '—',
    actualOutput: status === 'pass' ? 'a3f8b2...matches' : status === 'fail' ? 'c7d1e4...actual' : '—',
    executionTimeMs: +(Math.random() * 2 + 0.1).toFixed(3),
    source, timestamp: '2026-02-10T09:00:00Z',
});

export const testVectorResults: TestVectorResult[] = [
    // ML-KEM vectors
    mkVector('tv1', 'FIPS203-KAT-001', 'ML-KEM', 'ML-KEM-512', 'keygen', 'pass', 'NIST ACVP'),
    mkVector('tv2', 'FIPS203-KAT-002', 'ML-KEM', 'ML-KEM-512', 'encapsulate', 'pass', 'NIST ACVP'),
    mkVector('tv3', 'FIPS203-KAT-003', 'ML-KEM', 'ML-KEM-512', 'decapsulate', 'pass', 'NIST ACVP'),
    mkVector('tv4', 'FIPS203-KAT-004', 'ML-KEM', 'ML-KEM-768', 'keygen', 'pass', 'NIST ACVP'),
    mkVector('tv5', 'FIPS203-KAT-005', 'ML-KEM', 'ML-KEM-768', 'encapsulate', 'pass', 'NIST ACVP'),
    mkVector('tv6', 'FIPS203-KAT-006', 'ML-KEM', 'ML-KEM-768', 'decapsulate', 'pass', 'NIST ACVP'),
    mkVector('tv7', 'FIPS203-KAT-007', 'ML-KEM', 'ML-KEM-1024', 'keygen', 'pass', 'NIST ACVP'),
    mkVector('tv8', 'FIPS203-KAT-008', 'ML-KEM', 'ML-KEM-1024', 'encapsulate', 'pass', 'NIST ACVP'),
    mkVector('tv9', 'FIPS203-KAT-009', 'ML-KEM', 'ML-KEM-1024', 'decapsulate', 'pass', 'NIST ACVP'),
    // ML-DSA vectors
    mkVector('tv10', 'FIPS204-KAT-001', 'ML-DSA', 'ML-DSA-44', 'keygen', 'pass', 'NIST ACVP'),
    mkVector('tv11', 'FIPS204-KAT-002', 'ML-DSA', 'ML-DSA-44', 'sign', 'pass', 'NIST ACVP'),
    mkVector('tv12', 'FIPS204-KAT-003', 'ML-DSA', 'ML-DSA-44', 'verify', 'pass', 'NIST ACVP'),
    mkVector('tv13', 'FIPS204-KAT-004', 'ML-DSA', 'ML-DSA-65', 'keygen', 'pass', 'NIST ACVP'),
    mkVector('tv14', 'FIPS204-KAT-005', 'ML-DSA', 'ML-DSA-65', 'sign', 'pass', 'NIST ACVP'),
    mkVector('tv15', 'FIPS204-KAT-006', 'ML-DSA', 'ML-DSA-65', 'verify', 'pass', 'NIST ACVP'),
    mkVector('tv16', 'FIPS204-KAT-007', 'ML-DSA', 'ML-DSA-87', 'keygen', 'pass', 'NIST ACVP'),
    mkVector('tv17', 'FIPS204-KAT-008', 'ML-DSA', 'ML-DSA-87', 'sign', 'pass', 'NIST ACVP'),
    mkVector('tv18', 'FIPS204-KAT-009', 'ML-DSA', 'ML-DSA-87', 'verify', 'pass', 'NIST ACVP'),
    // SLH-DSA vectors
    mkVector('tv19', 'FIPS205-KAT-001', 'SLH-DSA', 'SLH-DSA-SHA2-128s', 'keygen', 'pass', 'NIST ACVP'),
    mkVector('tv20', 'FIPS205-KAT-002', 'SLH-DSA', 'SLH-DSA-SHA2-128s', 'sign', 'pass', 'NIST ACVP'),
    mkVector('tv21', 'FIPS205-KAT-003', 'SLH-DSA', 'SLH-DSA-SHA2-128s', 'verify', 'pass', 'NIST ACVP'),
    mkVector('tv22', 'FIPS205-KAT-004', 'SLH-DSA', 'SLH-DSA-SHA2-128f', 'keygen', 'pass', 'NIST ACVP'),
    mkVector('tv23', 'FIPS205-KAT-005', 'SLH-DSA', 'SLH-DSA-SHA2-128f', 'sign', 'fail', 'NIST ACVP'),
    mkVector('tv24', 'FIPS205-KAT-006', 'SLH-DSA', 'SLH-DSA-SHA2-128f', 'verify', 'pass', 'NIST ACVP'),
    mkVector('tv25', 'FIPS205-KAT-007', 'SLH-DSA', 'SLH-DSA-SHA2-256s', 'keygen', 'pass', 'NIST ACVP'),
    mkVector('tv26', 'FIPS205-KAT-008', 'SLH-DSA', 'SLH-DSA-SHA2-256s', 'sign', 'pass', 'NIST ACVP'),
    mkVector('tv27', 'FIPS205-KAT-009', 'SLH-DSA', 'SLH-DSA-SHA2-256s', 'verify', 'pass', 'NIST ACVP'),
];

// ─── Compliance Reports ────────────────────────────────────────────
export const complianceReports: ComplianceReport[] = [
    {
        id: 'cr1', algorithmFamily: 'ML-KEM', standard: 'FIPS 203',
        totalVectors: 9, passedVectors: 9, failedVectors: 0, skippedVectors: 0,
        compliancePercent: 100, status: 'compliant', deviations: [],
        generatedAt: '2026-02-10T10:00:00Z', sdkVersion: '2.1.0',
    },
    {
        id: 'cr2', algorithmFamily: 'ML-DSA', standard: 'FIPS 204',
        totalVectors: 9, passedVectors: 9, failedVectors: 0, skippedVectors: 0,
        compliancePercent: 100, status: 'compliant', deviations: [],
        generatedAt: '2026-02-10T10:00:00Z', sdkVersion: '2.1.0',
    },
    {
        id: 'cr3', algorithmFamily: 'SLH-DSA', standard: 'FIPS 205',
        totalVectors: 9, passedVectors: 8, failedVectors: 1, skippedVectors: 0,
        compliancePercent: 88.9, status: 'partial',
        deviations: [
            {
                id: 'd1',
                description: 'SLH-DSA-SHA2-128f sign operation produces non-deterministic output inconsistent with FIPS 205 §5.2 requirement',
                severity: 'critical',
                vectorId: 'FIPS205-KAT-005',
                recommendation: 'Review randomness source in SDK wrapper; ensure deterministic signing mode is used per standard',
            },
        ],
        generatedAt: '2026-02-10T10:00:00Z', sdkVersion: '2.1.0',
    },
];

// ─── Correctness Tests ─────────────────────────────────────────────
export const correctnessTests: CorrectnessTest[] = [
    { id: 'ct1', name: 'ML-KEM-768 keypair roundtrip', category: 'integration', algorithmFamily: 'ML-KEM', parameterSet: 'ML-KEM-768', status: 'pass', executionTimeMs: 12.4, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct2', name: 'ML-KEM-768 encaps/decaps consistency', category: 'integration', algorithmFamily: 'ML-KEM', parameterSet: 'ML-KEM-768', status: 'pass', executionTimeMs: 18.7, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct3', name: 'ML-KEM-512 serialization format', category: 'serialization', algorithmFamily: 'ML-KEM', parameterSet: 'ML-KEM-512', status: 'pass', executionTimeMs: 5.2, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct4', name: 'ML-KEM invalid ciphertext handling', category: 'error-handling', algorithmFamily: 'ML-KEM', parameterSet: 'ML-KEM-768', status: 'pass', executionTimeMs: 3.1, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct5', name: 'ML-DSA-65 sign/verify roundtrip', category: 'integration', algorithmFamily: 'ML-DSA', parameterSet: 'ML-DSA-65', status: 'pass', executionTimeMs: 24.8, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct6', name: 'ML-DSA-44 parameter validation', category: 'integration', algorithmFamily: 'ML-DSA', parameterSet: 'ML-DSA-44', status: 'pass', executionTimeMs: 2.1, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct7', name: 'ML-DSA-87 large message signing', category: 'integration', algorithmFamily: 'ML-DSA', parameterSet: 'ML-DSA-87', status: 'pass', executionTimeMs: 45.3, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct8', name: 'ML-DSA invalid signature rejection', category: 'error-handling', algorithmFamily: 'ML-DSA', parameterSet: 'ML-DSA-65', status: 'pass', executionTimeMs: 4.8, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct9', name: 'ML-DSA key serialization roundtrip', category: 'serialization', algorithmFamily: 'ML-DSA', parameterSet: 'ML-DSA-65', status: 'pass', executionTimeMs: 6.4, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct10', name: 'SLH-DSA-SHA2-128f sign/verify', category: 'integration', algorithmFamily: 'SLH-DSA', parameterSet: 'SLH-DSA-SHA2-128f', status: 'pass', executionTimeMs: 156.2, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct11', name: 'SLH-DSA-SHA2-128s keypair gen', category: 'integration', algorithmFamily: 'SLH-DSA', parameterSet: 'SLH-DSA-SHA2-128s', status: 'pass', executionTimeMs: 34.6, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct12', name: 'SLH-DSA null input handling', category: 'error-handling', algorithmFamily: 'SLH-DSA', parameterSet: 'SLH-DSA-SHA2-128f', status: 'pass', executionTimeMs: 1.2, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct13', name: 'SLH-DSA key format compatibility', category: 'serialization', algorithmFamily: 'SLH-DSA', parameterSet: 'SLH-DSA-SHA2-256s', status: 'fail', executionTimeMs: 8.9, errorMessage: 'Key format version mismatch: expected v2, got v1', timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct14', name: 'SDK version regression v2.0→v2.1', category: 'regression', algorithmFamily: 'ML-KEM', parameterSet: 'ML-KEM-768', status: 'pass', executionTimeMs: 22.1, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct15', name: 'SDK version regression v2.0→v2.1', category: 'regression', algorithmFamily: 'ML-DSA', parameterSet: 'ML-DSA-65', status: 'pass', executionTimeMs: 31.4, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct16', name: 'SDK version regression v2.0→v2.1', category: 'regression', algorithmFamily: 'SLH-DSA', parameterSet: 'SLH-DSA-SHA2-128f', status: 'pass', executionTimeMs: 178.9, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct17', name: 'Cross-library interop OQS↔OpenSSL', category: 'integration', algorithmFamily: 'ML-KEM', parameterSet: 'ML-KEM-1024', status: 'pass', executionTimeMs: 42.3, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
    { id: 'ct18', name: 'Buffer overflow boundary test', category: 'error-handling', algorithmFamily: 'ML-KEM', parameterSet: 'ML-KEM-1024', status: 'pass', executionTimeMs: 1.8, timestamp: '2026-02-10T09:00:00Z', sdkVersion: '2.1.0' },
];

export const correctnessTestSuites: CorrectnessTestSuite[] = [
    { id: 'cs1', name: 'Integration Tests', category: 'integration', totalTests: 7, passed: 7, failed: 0, skipped: 0, errors: 0, duration: 334.3, timestamp: '2026-02-10T09:00:00Z' },
    { id: 'cs2', name: 'Regression Tests', category: 'regression', totalTests: 3, passed: 3, failed: 0, skipped: 0, errors: 0, duration: 232.4, timestamp: '2026-02-10T09:00:00Z' },
    { id: 'cs3', name: 'Error Handling Tests', category: 'error-handling', totalTests: 4, passed: 4, failed: 0, skipped: 0, errors: 0, duration: 10.9, timestamp: '2026-02-10T09:00:00Z' },
    { id: 'cs4', name: 'Serialization Tests', category: 'serialization', totalTests: 4, passed: 3, failed: 1, skipped: 0, errors: 0, duration: 26.9, timestamp: '2026-02-10T09:00:00Z' },
];

// ─── Dashboard Metrics ─────────────────────────────────────────────
export const dashboardMetrics: DashboardMetrics = {
    totalAlgorithms: 3,
    totalParameterSets: 9,
    totalTestsExecuted: 45,
    overallPassRate: 97.8,
    avgPerformanceOverhead: 16.8,
    lastRunTimestamp: '2026-02-10T09:15:00Z',
    sdkVersion: '2.1.0',
    complianceStatus: {
        'ML-KEM': 'compliant',
        'ML-DSA': 'compliant',
        'SLH-DSA': 'partial',
    },
};

// ─── Default Thresholds ────────────────────────────────────────────
export const defaultThresholds: ThresholdConfig[] = [
    { algorithmFamily: 'ML-KEM', operation: 'keygen', maxTimeMs: 1.0, maxOverheadPercent: 25, maxMemoryKb: 8192, regressionThresholdPercent: 10 },
    { algorithmFamily: 'ML-KEM', operation: 'encapsulate', maxTimeMs: 1.0, maxOverheadPercent: 25, maxMemoryKb: 8192, regressionThresholdPercent: 10 },
    { algorithmFamily: 'ML-KEM', operation: 'decapsulate', maxTimeMs: 1.0, maxOverheadPercent: 25, maxMemoryKb: 8192, regressionThresholdPercent: 10 },
    { algorithmFamily: 'ML-DSA', operation: 'keygen', maxTimeMs: 2.0, maxOverheadPercent: 25, maxMemoryKb: 12288, regressionThresholdPercent: 10 },
    { algorithmFamily: 'ML-DSA', operation: 'sign', maxTimeMs: 5.0, maxOverheadPercent: 20, maxMemoryKb: 16384, regressionThresholdPercent: 10 },
    { algorithmFamily: 'ML-DSA', operation: 'verify', maxTimeMs: 2.0, maxOverheadPercent: 25, maxMemoryKb: 12288, regressionThresholdPercent: 10 },
    { algorithmFamily: 'SLH-DSA', operation: 'keygen', maxTimeMs: 10.0, maxOverheadPercent: 20, maxMemoryKb: 16384, regressionThresholdPercent: 15 },
    { algorithmFamily: 'SLH-DSA', operation: 'sign', maxTimeMs: 120.0, maxOverheadPercent: 20, maxMemoryKb: 65536, regressionThresholdPercent: 15 },
    { algorithmFamily: 'SLH-DSA', operation: 'verify', maxTimeMs: 10.0, maxOverheadPercent: 20, maxMemoryKb: 16384, regressionThresholdPercent: 15 },
];
