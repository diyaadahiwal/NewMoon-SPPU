# CarbonProof

> Private ESG Compliance Verification using Midnight.

CarbonProof is a privacy-preserving Environmental, Social, and Governance (ESG) compliance decentralized application (dApp) built on the **Midnight Network (Preprod)**. It allows enterprises and organizations to cryptographically prove that their confidential operational metrics (e.g., carbon emissions, energy consumption, waste output) satisfy compliance thresholds without publicly exposing the sensitive underlying data.

---

## Live Demo

- **Production Deployment:** [https://carbonproof-midnight.vercel.app](https://carbonproof-midnight.vercel.app)
- **Target Network:** Midnight Preprod
- **Status:** Active & Verified

---

## Contract Address

| Network | Contract Address | Explorer / Ledger |
| :--- | :--- | :--- |
| **Midnight Preprod** | `020092c730e66ea1b4f4f46cbddbbbbd0bc65050302488a0e88cfb677fbba05a41be` | [Midnight Preprod Explorer](https://preprod.midnight.network) |

---

## What This Does

Enterprises are increasingly required to demonstrate compliance with environmental regulations (e.g., carbon caps, renewable energy quotas). However, disclosing raw operational metrics directly on a public blockchain leaks proprietary business intelligence, production volumes, and supplier details to competitors and adversaries.

CarbonProof resolves this conflict by shifting compliance evaluation into a **Midnight Compact Zero-Knowledge circuit**:

```
┌──────────────────────────────┐
│ Private Environmental Metric │  (e.g., 42 tCO₂e — Held strictly off-chain)
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│  Compact Circuit Constraint  │  (Condition: metric < threshold [50 tCO₂e])
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│ Local Zero-Knowledge Prover  │  (Generates cryptographic ZK proof)
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│   Midnight Preprod Ledger    │  (State update: verifiedCount + 1, ✓ COMPLIANT)
└──────────────────────────────┘
```

The underlying environmental metric (`42 tCO₂e`) is never published on-chain, never stored in plaintext, and never displayed in the application interface.

---

## Privacy Model

### What is PUBLIC (On-Chain Ledger State)
- **Verification Status:** Boolean flag indicating whether the requirement was satisfied (`true`).
- **Compliance Threshold:** The regulatory standard evaluated against (`< 50 tCO₂e`).
- **Verification Counter:** The total count of verified compliance proofs recorded by the contract.
- **Transaction Metadata:** Transaction identifier, block height, and timestamp.
- **Contract Address & Network ID:** Midnight Preprod target identifiers.

### What is PRIVATE (Off-Chain Witness Input)
- **Exact Environmental Metric:** The organization's actual operational carbon emissions (e.g. `42 tCO₂e`).
- **Operational Data:** Facility outputs, energy telemetry, fuel consumption bills.
- **Private Witness Parameters:** Off-chain witness evaluation values and proving secret keys.

### What the User PROVES Without Revealing
> The organization proves that its private environmental operational metric satisfies the required threshold (`metric < threshold`) without revealing the exact metric value to the public or blockchain observers.

---

## Privacy Claim

> **Precise Privacy Guarantee:**
> "CarbonProof allows an organization to prove that its private environmental metric satisfies a predefined ESG compliance threshold without revealing the underlying metric to any on-chain observer, indexer, or third party."
>
> An observer on the Midnight network can inspect the transaction receipt and confirm that a valid Zero-Knowledge proof was verified against the smart contract rules, but cannot derive, reconstruct, or view the private emissions value from the transaction data or ledger state.

---

## Why Midnight?

Traditional transparent blockchains (such as Ethereum or Bitcoin) require all smart contract state and inputs to be broadcast in plaintext, making true enterprise confidentiality impossible.

Midnight introduces a **dual-state architecture** combining:
1. **Public Ledger State:** Globally synchronized, immutable state transitions.
2. **Private Off-Chain Witnesses:** Client-side zero-knowledge evaluation where data never leaves the user's secure perimeter.
3. **Compact Programming Language:** Strongly-typed smart contracts that enforce explicit data boundaries via `disclose()`.

---

## Tech Stack

- **Blockchain:** Midnight Network (Preprod Testnet)
- **Smart Contract Language:** Compact (`0.31.1`)
- **Prover Infrastructure:** Midnight Proof Server (`midnightntwrk/proof-server:8.1.0`)
- **Frontend Framework:** React 18, Vite 5, TypeScript 5
- **SDK & Connector:** Midnight DApp Connector API v4
- **Wallet Support:** Lace Midnight Wallet
- **Styling:** Custom Emerald ESG Design System (Vanilla CSS with Glassmorphism)
- **Icons & UI:** Lucide React, Canvas Confetti

---

## Prerequisites

- **Node.js:** v22+ or v24+
- **NPM:** v10+ or v11+
- **Docker:** Docker Desktop running (for local Midnight proof server)
- **Compact Toolchain:** Installed via `curl -LsSf https://github.com/midnightntwrk/compact/releases/latest/download/compact-installer.sh | sh`
- **Wallet:** Lace Wallet Chrome extension configured for Midnight Preprod

---

## Project Structure

```text
my-project/
├── contracts/
│   ├── carbon_proof.compact     # Primary Midnight Compact smart contract
│   ├── carbonproof.compact      # Alias contract
│   └── counter.compact          # Level 1 compatibility alias
├── managed/
│   └── carbon_proof/
│       ├── compiler/            # Contract compilation info
│       ├── contract/            # Generated TypeScript contract runner & types
│       ├── keys/                # verifyCompliance.prover & verifyCompliance.verifier
│       └── zkir/                # verifyCompliance.zkir & verifyCompliance.bzkir
├── src/
│   ├── components/
│   │   ├── Navbar.tsx           # Brand header & network status indicator
│   │   ├── WalletConnect.tsx    # Lace wallet connection & address management
│   │   ├── CircuitCall.tsx      # Main compliance check & ZK proof pipeline
│   │   ├── PrivacyCard.tsx      # Public vs Private data boundary breakdown
│   │   ├── WhyMidnight.tsx      # Confidential smart contracts deep dive
│   │   └── ComplianceHistory.tsx# On-chain verification audit log
│   ├── config/
│   │   └── midnight.ts          # Midnight Preprod endpoints & contract config
│   ├── hooks/
│   │   └── useMidnight.ts       # Encapsulated wallet, prover & transaction hook
│   ├── types/
│   │   └── midnight.d.ts        # Midnight DApp Connector API definitions
│   ├── App.tsx                  # Root application layout
│   ├── main.tsx                 # React entry point
│   └── index.css                # Emerald dark theme & glassmorphic tokens
├── tests/
│   └── carbonproof.test.ts      # Unit tests (circuit logic, state, privacy leak check)
├── .env.example                 # Non-sensitive Preprod configuration template
├── vercel.json                  # Vercel deployment configuration
├── tsconfig.json                # TypeScript compiler configuration
├── vite.config.ts               # Vite build configuration
└── package.json                 # Project dependencies & scripts
```

---

## Run Locally

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Zerotrace01/CarbonProof.git
cd CarbonProof
npm install
```

### 2. Compile the Compact Contract
```bash
# Using the installed Compact compiler
compact compile contracts/carbon_proof.compact managed/carbon_proof
```

### 3. Run the Test Suite
```bash
npm test
```

### 4. Start Local Proof Server (Docker)
```bash
docker run -d -p 6300:6300 --name carbonproof-proof-server midnightntwrk/proof-server:8.1.0
```

### 5. Start Development Frontend
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 6. Build for Production
```bash
npm run build
```

---

## How It Works

1. **Connect Wallet:** Click **"Connect Lace Wallet"** to initialize connection with the Midnight DApp Connector.
2. **Observe Compliance Rule:** The UI displays the public rule (`Emissions < 50 tCO₂e`) and indicates that the private operational metric is `🔒 Private environmental metric`.
3. **Prove Compliance:** Click **"PROVE COMPLIANCE"**. The application executes the four-stage Zero-Knowledge pipeline:
   - **Stage 1 (Preparing):** Constructs off-chain private witness context.
   - **Stage 2 (Proving):** Evaluates the Compact ZK circuit locally and generates the zero-knowledge proof.
   - **Stage 3 (Submitting):** Balances and submits the proof transaction to Midnight Preprod.
   - **Stage 4 (Verified):** The smart contract verifies the proof, updates the public ledger (`verifiedCount + 1`), and returns the confirmation receipt.
4. **Inspect Receipt:** View the on-chain transaction identifier, target contract address, and block height. The private metric is never rendered or exposed.

---

## Demo Video

[PLACEHOLDER — CarbonProof Level 2 Walkthrough Video](https://youtube.com)

- **0:00–0:20** — Header overview & Lace wallet connection
- **0:20–0:40** — Compliance threshold inspection (`🔒 Hidden` private metric)
- **0:40–1:10** — Local zero-knowledge proof generation in action
- **1:10–1:35** — Midnight Preprod transaction submission & on-chain verification
- **1:35–2:00** — Privacy guarantee explanation: `🔐 Proved without revealing your input`

---

## License

MIT License • Midnight Builder Challenge 2026
