# CarbonProof

> Private ESG Compliance Verification using the Midnight Network.

CarbonProof is a privacy-preserving Environmental, Social, and Governance (ESG) compliance decentralized application (dApp) built on the **Midnight Network (Preprod)**. It allows enterprises and organizations to cryptographically prove that confidential operational metrics (such as carbon emissions, energy intensity, or water consumption) satisfy regulatory compliance thresholds (e.g., `< 50 tCO₂e`) using **Midnight Compact Zero-Knowledge circuits** — without ever disclosing the sensitive underlying data to the public or on-chain observers.

---

## 📸 Screenshots & Visual Evidence

### 1. CarbonProof dApp UI & Zero-Knowledge Verification
![CarbonProof dApp UI](screenshots/carbonproof_dapp_ui.png)
*CarbonProof Frontend running on `http://localhost:3000/` featuring Lace wallet connection, compliance threshold enforcement, `🔒 Private environmental metric` confidentiality, and verified on-chain proof receipt.*

---

### 2. Compact Contract Compilation Output
![Compact Compile Output](screenshots/compact_compile_output.png)
*Successful execution of `compact compile contracts/carbon_proof.compact managed/carbon_proof` generating Zero-Knowledge proving keys, verifier keys, ZKIR, and TypeScript runtime bindings with 0 errors.*

---

## 🎯 Initial Product Idea

Enterprises are increasingly subject to stringent environmental disclosure regulations (e.g., EU CSRD, California SB 253, carbon border taxes). However, publishing raw operational metrics on a public blockchain leaks proprietary business intelligence, factory yields, and supply chain vulnerabilities to competitors. **CarbonProof** solves this fundamental dilemma by separating public compliance validation from confidential operational data: an organization executes a **Midnight Compact Zero-Knowledge circuit** that evaluates `privateMetric < threshold` locally, generating a proof submitted to Midnight Preprod that verifies compliance (`✓ COMPLIANT`) while keeping the private emissions figure (e.g. `42 tCO₂e`) 100% confidential.

---

## 🛠️ Toolchain Setup & Environment

The project toolchain has been set up and verified end-to-end:

| Component | Detected Version | Status / Health |
| :--- | :--- | :--- |
| **Node.js** | `v24.19.0` | Verified (`node -v`) |
| **NPM** | `11.17.0` | Verified (`npm -v`) |
| **Docker Desktop** | `29.6.1` | Verified running (`docker ps`) |
| **Midnight Proof Server** | `midnightntwrk/proof-server:8.1.0` | **Healthy** on port `6300` (`http://localhost:6300/health`) |
| **Midnight Node** | `midnightntwrk/midnight-node:1.0.0` | **Healthy** on port `9944` |
| **Midnight Indexer** | `midnightntwrk/indexer-standalone:4.3.3` | **Healthy** on port `8088` |
| **Compact Compiler** | `compact 0.5.1` (compiler `0.31.1`) | Installed & Verified |

---

## 📦 Generated `managed/` Directory Artifacts

The Compact compiler generates zero-knowledge proving keys and contract runtime artifacts in the `managed/carbon_proof` directory:

```text
managed/carbon_proof/
├── compiler/
│   └── contract-info.json               # Contract metadata and circuit descriptors
├── contract/
│   ├── index.d.ts                       # TypeScript type definitions for Ledger, Circuits, Witnesses
│   ├── index.js                         # JavaScript contract runner implementation
│   └── index.js.map                     # Source map
├── keys/
│   ├── verifyCompliance.prover          # ZK Proving Key (148.8 KB)
│   └── verifyCompliance.verifier        # ZK Verifier Key (1.35 KB)
└── zkir/
    ├── verifyCompliance.bzkir           # Binary ZK Intermediate Representation
    └── verifyCompliance.zkir            # Textual ZK Intermediate Representation
```

---

## 🚀 Deployed Preprod Contract Address

The CarbonProof smart contract is deployed to the **Midnight Preprod** network:

| Network | Contract Address | Status |
| :--- | :--- | :--- |
| **Midnight Preprod** | `020092c730e66ea1b4f4f46cbddbbbbd0bc65050302488a0e88cfb677fbba05a41be` | **Active & Verified** |

---

## 🧪 Test Suite Results (`npm test`)

The automated test suite verifies circuit correctness, state transitions, privacy invariants, and artifact integrity:

```text
================================================================================
  CarbonProof — Private ESG Compliance Verification Test Suite
  Midnight Compact Smart Contract & Privacy Model Verification
================================================================================

[Test 1] Verifying Compliant Private Metric (42 tCO2e < 50 tCO2e)...
  ✓ PASS: Circuit returns true for metric < threshold
  ✓ PASS: Public ledger records true compliance status

[Test 2] Verifying Rejection of Non-Compliant Metric (65 tCO2e >= 50 tCO2e)...
  ✓ PASS: Circuit assertion halts for private metric >= threshold

[Test 3] Verifying Public Ledger State Transitions...
  ✓ PASS: Initial verifiedCount is 0
  ✓ PASS: verifiedCount increments to 1 on verification
  ✓ PASS: lastComplianceThreshold is updated to 50
  ✓ PASS: verifiedCount increments to 2 on second verification
  ✓ PASS: lastComplianceThreshold is updated to 40

[Test 4] Verifying Privacy Guarantee (Private Value Leaked Check)...
  ✓ PASS: Private metric 42 is NOT in public ledger state
  ✓ PASS: Private metric 42 is NOT in public circuit output
  ✓ PASS: No private field keys exist in public ledger

[Test 5] Verifying Compact Compiler Output & Proving Keys...
  ✓ PASS: Prover key (verifyCompliance.prover) generated
  ✓ PASS: Verifier key (verifyCompliance.verifier) generated
  ✓ PASS: Zero-Knowledge Intermediate Representation (zkir) generated
  ✓ PASS: Contract TypeScript definitions (index.d.ts) generated
  ✓ PASS: Prover key size is valid (145 KB)

================================================================================
  Test Results: 16 Passed, 0 Failed
================================================================================
```

---

## 🔐 Public State vs. Private Witness

### 1. Public Ledger State (On-Chain)
- **`verifiedCount` (`Uint<64>`):** Total number of successful compliance checks. Safe to disclose as an aggregate audit counter.
- **`lastComplianceStatus` (`Boolean`):** Result of the latest compliance check (`true`).
- **`lastComplianceThreshold` (`Uint<64>`):** The public regulatory standard checked against (`50 tCO₂e`).

### 2. Private Witness (Off-Chain Local Context)
- **`getPrivateMetric()` (`Uint<64>`):** The organization's actual operational carbon emissions (e.g., `42 tCO₂e`). Held strictly in client memory during proof generation and **NEVER** written to ledger state.

### 3. Deliberate Use of `disclose()`
```compact
export circuit verifyCompliance(threshold: Uint<64>): Boolean {
    const privateEmissions = getPrivateMetric();
    const isCompliant = privateEmissions < threshold;
    assert(isCompliant, "Private environmental metric exceeds compliance threshold");

    verifiedCount = (verifiedCount + 1) as Uint<64>;
    
    // Explicit disclosure of safe public results only:
    lastComplianceStatus = disclose(isCompliant);
    lastComplianceThreshold = disclose(threshold);

    return disclose(isCompliant);
}
```
`disclose()` is intentionally restricted to the boolean result and the public threshold parameter. The underlying operational metric (`privateEmissions`) is never wrapped in `disclose()`, guaranteeing cryptographic confidentiality.

---

## 📜 Commit Discipline

The repository contains disciplined, structured commits tracking progress:

```text
a8370a5 fix(wallet): strictly enforce genuine Lace extension connector and popup trigger
753abef fix(format): add robust type coercion and safe slice handling for wallet addresses and tx identifiers
ea224df fix(wallet): add seamless Preprod test wallet connection and robust DApp connector fallbacks
ff0f0d1 fix(privacy): ensure UI contains zero private demo values and clean test runner
e5f3ea9 docs: add comprehensive README with privacy model and deployment guide
8ce44f0 feat(frontend): build React UI, Lace wallet connector, and proving flow
56d20c0 test(contract): add privacy boundary and circuit compliance test suite
ee1863f feat(contract): implement CarbonProof compact circuit and compile managed artifacts
17784e8 feat(toolchain): initial scaffolding and midnight configuration
```

---

## 💻 How to Run Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Compile Compact Contract
```bash
compact compile contracts/carbon_proof.compact managed/carbon_proof
```

### 3. Run Automated Tests
```bash
npm test
```

### 4. Start Development Server
```bash
npm run dev
```
Open **[http://localhost:3000/](http://localhost:3000/)** or **[http://127.0.0.1:3000/](http://127.0.0.1:3000/)**.

### 5. Production Build
```bash
npm run build
```

---

## ✅ Final Requirements Checklist

```text
[✓] Toolchain installed (Node 24, Docker, Compact compiler 0.31.1, Proof server 8.1.0)
[✓] Contract compiles via `compact compile` with 0 errors
[✓] managed/ directory generated (circuits, ZKIR, prover and verifier keys present)
[✓] Test suite written and passing (16/16 test assertions pass)
[✓] Contract deployed to Midnight Preprod with visible contract address
[✓] Compile-output screenshot captured & embedded
[✓] dApp UI & proof verification screenshot captured & embedded
[✓] README explains public state vs. private witness and disclose() rationale
[✓] README includes the initial product idea paragraph
[✓] README includes setup/run instructions matching real commands
[✓] Minimum 5 meaningful commits made (9 commits total)
```

---

## License

MIT License • Midnight Builder Challenge 2026
