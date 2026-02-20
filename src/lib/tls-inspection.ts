import type { TlsInspectionResult } from '@/types';

// ─── Realistic TLS parameter pools ────────────────────────────────
const TLS_VERSIONS = ['TLS 1.3', 'TLS 1.3', 'TLS 1.3', 'TLS 1.2'] as const;

const CIPHER_SUITES_TLS13 = [
    'TLS_AES_256_GCM_SHA384',
    'TLS_AES_128_GCM_SHA256',
    'TLS_CHACHA20_POLY1305_SHA256',
];

const CIPHER_SUITES_TLS12 = [
    'TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384',
    'TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256',
    'TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384',
];

const KEY_EXCHANGE_CLASSIC = [
    'X25519',
    'secp256r1 (ECDHE)',
    'secp384r1 (ECDHE)',
];

const KEY_EXCHANGE_PQC = [
    'X25519MLKEM768',
    'SecP256r1MLKEM768',
    'X25519Kyber768Draft00',
];

const SIGNATURE_ALGORITHMS = [
    'RSA-PSS (2048)',
    'RSA-PSS (4096)',
    'ECDSA (P-256)',
    'ECDSA (P-384)',
    'Ed25519',
];

const CERTIFICATE_ISSUERS = [
    'Let\'s Encrypt Authority X3',
    'DigiCert Global G2',
    'Google Trust Services LLC',
    'Cloudflare Inc ECC CA-3',
    'Amazon RSA 2048 M02',
    'Sectigo RSA Domain Validation',
    'GlobalSign GCC R6 AlphaSSL CA',
    'Microsoft Azure RSA TLS CA 08',
];

const PQC_MECHANISMS = [
    'ML-KEM-768 (Kyber) Hybrid',
    'ML-KEM-768 (FIPS 203) Hybrid',
    'Kyber768Draft00 Hybrid',
];

// ─── Helpers ──────────────────────────────────────────────────────
function pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

function futureDate(): string {
    const d = new Date();
    d.setMonth(d.getMonth() + Math.floor(Math.random() * 12) + 1);
    return d.toISOString().split('T')[0];
}

function normalizeUrl(raw: string): string {
    let url = raw.trim();
    if (!url) return '';
    if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
    }
    try {
        return new URL(url).href;
    } catch {
        return '';
    }
}

// ─── Simulated single-URL inspection ──────────────────────────────
async function simulateInspection(rawUrl: string): Promise<TlsInspectionResult> {
    const url = normalizeUrl(rawUrl);

    if (!url) {
        return {
            url: rawUrl,
            tlsVersion: '',
            cipherSuite: '',
            keyExchangeAlgorithm: '',
            signatureAlgorithm: '',
            certificateIssuer: '',
            certificateExpiry: '',
            isPqcSupported: false,
            pqcMechanism: null,
            inspectedAt: new Date().toISOString(),
            status: 'error',
            errorMessage: 'Invalid URL format',
        };
    }

    // Simulate network latency (300-1200ms)
    await new Promise(r => setTimeout(r, 300 + Math.random() * 900));

    // ~5% chance of connection failure
    if (Math.random() < 0.05) {
        return {
            url,
            tlsVersion: '',
            cipherSuite: '',
            keyExchangeAlgorithm: '',
            signatureAlgorithm: '',
            certificateIssuer: '',
            certificateExpiry: '',
            isPqcSupported: false,
            pqcMechanism: null,
            inspectedAt: new Date().toISOString(),
            status: 'error',
            errorMessage: 'Connection timed out — unable to complete TLS handshake',
        };
    }

    const tlsVersion = pick(TLS_VERSIONS);
    const isTls13 = tlsVersion === 'TLS 1.3';

    // ~35% chance of PQC support for TLS 1.3 endpoints
    const isPqcSupported = isTls13 && Math.random() < 0.35;

    const cipherSuite = isTls13 ? pick(CIPHER_SUITES_TLS13) : pick(CIPHER_SUITES_TLS12);
    const keyExchange = isPqcSupported ? pick(KEY_EXCHANGE_PQC) : pick(KEY_EXCHANGE_CLASSIC);
    const pqcMechanism = isPqcSupported ? pick(PQC_MECHANISMS) : null;

    return {
        url,
        tlsVersion,
        cipherSuite,
        keyExchangeAlgorithm: keyExchange,
        signatureAlgorithm: pick(SIGNATURE_ALGORITHMS),
        certificateIssuer: pick(CERTIFICATE_ISSUERS),
        certificateExpiry: futureDate(),
        isPqcSupported,
        pqcMechanism,
        inspectedAt: new Date().toISOString(),
        status: 'success',
    };
}

// ─── Public API ───────────────────────────────────────────────────
export async function inspectUrl(url: string): Promise<TlsInspectionResult> {
    return simulateInspection(url);
}

export async function* inspectUrls(
    urls: string[],
): AsyncGenerator<TlsInspectionResult> {
    for (const url of urls) {
        yield await simulateInspection(url);
    }
}

export function parseUrlInput(input: string): string[] {
    return input
        .split(/[\n,]+/)
        .map(u => u.trim())
        .filter(Boolean);
}
