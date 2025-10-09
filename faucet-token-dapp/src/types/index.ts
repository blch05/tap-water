// Tipos de datos para TypeScript
export interface TokenData {
  name: string
  symbol: string
  decimals: number
  totalSupply: bigint
}

export interface UserClaimStatus {
  address: string
  hasClaimed: boolean
  balance: bigint
}

export interface TransactionStatus {
  hash: string
  isPending: boolean
  isConfirming: boolean
  isSuccess: boolean
  error: Error | null
}
