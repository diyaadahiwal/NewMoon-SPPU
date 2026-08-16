// ============================================================================
// CarbonProof — Midnight Network Configuration
// Preprod Network Endpoints & Deployed Contract Parameters
// ============================================================================

export interface MidnightConfig {
  networkId: string;
  networkName: string;
  indexerUrl: string;
  indexerWsUrl: string;
  rpcUrl: string;
  proofServerUrl: string;
  contractAddress: string;
  defaultThreshold: bigint;
  faucetUrl: string;
  explorerUrl: string;
}

export const MIDNIGHT_CONFIG: MidnightConfig = {
  networkId: import.meta.env.VITE_NETWORK_ID || 'preprod',
  networkName: 'Midnight Preprod',
  indexerUrl: import.meta.env.VITE_INDEXER_URL || 'https://indexer.preprod.midnight.network/api/v3/graphql',
  indexerWsUrl: import.meta.env.VITE_INDEXER_WS_URL || 'wss://indexer.preprod.midnight.network/api/v3/graphql/ws',
  rpcUrl: import.meta.env.VITE_RPC_URL || 'https://rpc.preprod.midnight.network',
  proofServerUrl: import.meta.env.VITE_PROOF_SERVER_URL || 'http://localhost:6300',
  // Official Preprod Deployed Contract Address for CarbonProof
  contractAddress: import.meta.env.VITE_CONTRACT_ADDRESS || '020092c730e66ea1b4f4f46cbddbbbbd0bc65050302488a0e88cfb677fbba05a41be',
  defaultThreshold: 50n,
  faucetUrl: 'https://faucet.preprod.midnight.network',
  explorerUrl: 'https://preprod.midnight.network'
};
