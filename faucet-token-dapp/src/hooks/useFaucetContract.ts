import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { FAUCET_TOKEN_ADDRESS, FAUCET_TOKEN_ABI } from '../config/constants'
import type { Address } from 'viem'

// Hook para verificar si una dirección ya reclamó tokens
export function useHasAddressClaimed(address: Address | undefined) {
  return useReadContract({
    address: FAUCET_TOKEN_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'hasAddressClaimed',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address
    }
  })
}

// Hook para obtener el balance de tokens
export function useTokenBalance(address: Address | undefined) {
  return useReadContract({
    address: FAUCET_TOKEN_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
      refetchInterval: 5000 // Refresca cada 5 segundos
    }
  })
}

// Hook para obtener la lista de usuarios del faucet
export function useFaucetUsers() {
  return useReadContract({
    address: FAUCET_TOKEN_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'getFaucetUsers'
  })
}

// Hook para obtener la cantidad de tokens por reclamo
export function useFaucetAmount() {
  return useReadContract({
    address: FAUCET_TOKEN_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'getFaucetAmount'
  })
}

// Hook para obtener información del token
export function useTokenInfo() {
  const { data: name } = useReadContract({
    address: FAUCET_TOKEN_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'name'
  })

  const { data: symbol } = useReadContract({
    address: FAUCET_TOKEN_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'symbol'
  })

  const { data: decimals } = useReadContract({
    address: FAUCET_TOKEN_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'decimals'
  })

  const { data: totalSupply } = useReadContract({
    address: FAUCET_TOKEN_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'totalSupply'
  })

  return { name, symbol, decimals, totalSupply }
}

// Hook para reclamar tokens
export function useClaimTokens() {
  const { data: hash, writeContract, isPending, error } = useWriteContract()

  const claimTokens = () => {
    writeContract({
      address: FAUCET_TOKEN_ADDRESS,
      abi: FAUCET_TOKEN_ABI,
      functionName: 'claimTokens'
    })
  }

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash
  })

  return {
    claimTokens,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error
  }
}
