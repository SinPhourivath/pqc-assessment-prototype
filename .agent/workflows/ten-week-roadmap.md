---
description: 10-week project roadmap and execution workflow for a new scratch build
---

# PQC Assessment Tool: Scratch-Build Workflow

This workflow tracks the development of the PQC Assessment Tool (React + Spring Boot) from zero to production.

## Prerequisites
- Java 21+ and Spring Boot 3.x
- Node.js 20+ and Vite
- PostgreSQL
- Native Cryptographic Libraries (OQS/OpenSSL) for benchmarking.

## Workflow Execution Steps

### Weeks 1-2: Setup & Schema
1. **Initialize Projects**: Run Spring Initializr and `npm create vite@latest`.
2. **Define Schema**: Create JPA entities for `Algorithm`, `Result`, and `ComplianceReport`.
3. **Draft UI**: Build the layout shell in React based on the prototype design.

### Weeks 3-4: The Cryptographic Core
1. **Build Runner**: Implement the backend service that executes native binary calls for benchmarking.
2. **Connect Dashboard**: Wire the React Dashboard to real (but early) backend endpoints for real-time data.
3. **Persistence**: Ensure all benchmark runs are saved correctly with accurate timing.

### Weeks 5-6: Validation & Charts
1. **Test Vector Logic**: Implement the NIST ACVP parsing logic in the Spring Boot backend.
2. **Dynamic Charting**: Implement the Benchmarking view in React with filtering and Recharts integration.
3. **Regression Detection**: Backend logic to compare new results against historical baselines.

### Weeks 7-8: Security & Reports
1. **Spring Security**: Lock down the API and implement user roles.
2. **Report Generation**: Implement the PDF export utility for compliance certificates.
3. **E2E Testing**: Verify the full flow from benchmark execution to report export.

### Weeks 9-10: Polish & CI
1. **Automation**: Setup GitHub Actions to run sanity checks and performance regressions.
2. **Optimization**: Optimize DB queries and frontend bundle size (chunking).
3. **Handoff**: Generate documentation and deploy the final artifact.

## Acceptance Criteria
- [ ] Spring Boot API is secure and persisted via PostgreSQL.
- [ ] Native benchmarks execute and results are stored.
- [ ] React frontend is responsive, lazy-loaded, and high-fidelity.
- [ ] Compliance reports meet NIST/FIPS documentation requirements.
- [ ] System is ready for auditor use.
