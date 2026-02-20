// ─── Algorithm Types ───────────────────────────────────────────────
export type AlgorithmFamily = 'ML-KEM' | 'ML-DSA' | 'SLH-DSA';
export type OperationType = 'keygen' | 'sign' | 'verify' | 'encapsulate' | 'decapsulate';

export interface AlgorithmParameterSet {
    name: string;
    securityLevel: number;       // NIST security level 1-5
    family: AlgorithmFamily;
}

export interface Algorithm {
    id: string;
    family: AlgorithmFamily;
    parameterSets: AlgorithmParameterSet[];
    description: string;
    standard: string;            // e.g. "FIPS 203", "FIPS 204", "FIPS 205"
    status: 'active' | 'deprecated' | 'experimental';
}

// ─── Performance Benchmarking ──────────────────────────────────────
export interface BenchmarkResult {
    id: string;
    algorithmFamily: AlgorithmFamily;
    parameterSet: string;
    operation: OperationType;
    wrapperTimeMs: number;       // SDK wrapper execution time
    bareBoneTimeMs: number;      // Direct library call time
    overheadPercent: number;     // Calculated overhead
    memoryUsageKb: number;
    cpuUtilization: number;      // 0-100
    iterations: number;
    timestamp: string;
    sdkVersion: string;
    libVersion: string;
}

export interface PerformanceHistory {
    date: string;
    algorithmFamily: AlgorithmFamily;
    parameterSet: string;
    operation: OperationType;
    avgTimeMs: number;
    p95TimeMs: number;
    p99TimeMs: number;
    memoryKb: number;
}

export interface RegressionAlert {
    id: string;
    algorithmFamily: AlgorithmFamily;
    parameterSet: string;
    operation: OperationType;
    previousAvgMs: number;
    currentAvgMs: number;
    changePercent: number;
    threshold: number;
    severity: 'low' | 'medium' | 'high' | 'critical';
    detectedAt: string;
    sdkVersion: string;
}

// ─── Security Validation ───────────────────────────────────────────
export type TestVectorStatus = 'pass' | 'fail' | 'skipped' | 'pending';

export interface TestVectorResult {
    id: string;
    vectorId: string;            // Official NIST vector identifier
    algorithmFamily: AlgorithmFamily;
    parameterSet: string;
    operation: OperationType;
    status: TestVectorStatus;
    expectedOutput: string;      // Hex-truncated
    actualOutput: string;        // Hex-truncated
    executionTimeMs: number;
    source: string;              // e.g. "NIST ACVP", "FIPS 203 KAT"
    timestamp: string;
}

export interface ComplianceReport {
    id: string;
    algorithmFamily: AlgorithmFamily;
    standard: string;            // "FIPS 203" etc.
    totalVectors: number;
    passedVectors: number;
    failedVectors: number;
    skippedVectors: number;
    compliancePercent: number;
    status: 'compliant' | 'non-compliant' | 'partial' | 'pending';
    deviations: Deviation[];
    generatedAt: string;
    sdkVersion: string;
}

export interface Deviation {
    id: string;
    description: string;
    severity: 'info' | 'warning' | 'critical';
    vectorId: string;
    recommendation: string;
}

// ─── Correctness Checking ──────────────────────────────────────────
export type TestCategory = 'integration' | 'regression' | 'error-handling' | 'serialization';

export interface CorrectnessTest {
    id: string;
    name: string;
    category: TestCategory;
    algorithmFamily: AlgorithmFamily;
    parameterSet: string;
    status: 'pass' | 'fail' | 'skipped' | 'error';
    executionTimeMs: number;
    errorMessage?: string;
    timestamp: string;
    sdkVersion: string;
}

export interface CorrectnessTestSuite {
    id: string;
    name: string;
    category: TestCategory;
    totalTests: number;
    passed: number;
    failed: number;
    skipped: number;
    errors: number;
    duration: number;
    timestamp: string;
}

// ─── Dashboard Metrics ─────────────────────────────────────────────
export interface DashboardMetrics {
    totalAlgorithms: number;
    totalParameterSets: number;
    totalTestsExecuted: number;
    overallPassRate: number;
    avgPerformanceOverhead: number;
    lastRunTimestamp: string;
    sdkVersion: string;
    complianceStatus: Record<AlgorithmFamily, 'compliant' | 'non-compliant' | 'partial'>;
}

// ─── Settings ──────────────────────────────────────────────────────
export interface ThresholdConfig {
    algorithmFamily: AlgorithmFamily;
    operation: OperationType;
    maxTimeMs: number;
    maxOverheadPercent: number;
    maxMemoryKb: number;
    regressionThresholdPercent: number;
}

// ─── TLS Handshake Inspection ─────────────────────────────────────
export type TlsInspectionStatus = 'success' | 'error' | 'pending' | 'inspecting';

export interface TlsInspectionResult {
    url: string;
    tlsVersion: string;
    cipherSuite: string;
    keyExchangeAlgorithm: string;
    signatureAlgorithm: string;
    certificateIssuer: string;
    certificateExpiry: string;
    isPqcSupported: boolean;
    pqcMechanism: string | null;
    inspectedAt: string;
    status: TlsInspectionStatus;
    errorMessage?: string;
}
