// ============================================================================
// CarbonProof — Midnight & DApp Connector Type Definitions
// ============================================================================

export type ProvingStage = 
  | 'idle'
  | 'preparing'
  | 'proving'
  | 'submitting'
  | 'success'
  | 'failed';

export interface VerificationReceipt {
  transactionId: string;
  blockHeight?: number;
  contractAddress: string;
  network: string;
  timestamp: string;
  isCompliant: boolean;
  threshold: number;
}

export interface WalletState {
  isConnected: boolean;
  isConnecting: boolean;
  address: string | null;
  shortAddress: string | null;
  networkId: string | null;
  walletName: string | null;
  error: string | null;
}

// Midnight DApp Connector v4 API Definitions
export interface MidnightInitialAPI {
  name: string;
  icon?: string;
  apiVersion: string;
  connect(networkId: string): Promise<MidnightConnectedAPI>;
}

export interface MidnightConnectedAPI {
  getShieldedAddresses(): Promise<string[]>;
  getUnshieldedAddress(): Promise<string>;
  getShieldedBalances(): Promise<Record<string, bigint>>;
  getUnshieldedBalances(): Promise<Record<string, bigint>>;
  getProvingProvider?(): Promise<any>;
  balanceUnsealedTransaction?(tx: any): Promise<any>;
  balanceSealedTransaction?(tx: any): Promise<any>;
  submitTx?(tx: any): Promise<{ txId: string; blockHeight?: number }>;
}

declare global {
  interface Window {
    midnight?: Record<string, MidnightInitialAPI> & {
      mnLace?: MidnightInitialAPI;
      lace?: MidnightInitialAPI;
    };
  }
}
