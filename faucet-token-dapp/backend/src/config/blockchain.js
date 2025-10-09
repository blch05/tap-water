import { createPublicClient, createWalletClient, http } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { sepolia } from 'viem/chains'
import { config } from './env.js'

// ABI del contrato FaucetToken
export const FAUCET_TOKEN_ABI = [
  {
    inputs: [],
    name: 'claimTokens',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function'
  },
  {
    inputs: [{ internalType: 'address', name: '', type: 'address' }],
    name: 'hasAddressClaimed',
    outputs: [{ internalType: 'bool', name: '', type: 'bool' }],
    stateMutability: 'view',
    type: 'function'
  },
  {
    inputs: [],
    name: 'getFaucetUsers',
    outputs: [{ internalType: 'address[]', name: '', type: 'address[]' }],
    stateMutability: 'view',
    type: 'function'
  },
  {
    inputs: [],
    name: 'getFaucetAmount',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function'
  },
  {
    inputs: [{ internalType: 'address', name: 'account', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function'
  },
  {
    inputs: [],
    name: 'name',
    outputs: [{ internalType: 'string', name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function'
  },
  {
    inputs: [],
    name: 'symbol',
    outputs: [{ internalType: 'string', name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function'
  }
]

const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS

if (!CONTRACT_ADDRESS) {
  throw new Error('CONTRACT_ADDRESS not set in environment variables')
}

if (!process.env.RPC_URL) {
  throw new Error('RPC_URL not set in environment variables')
}

if (!process.env.PRIVATE_KEY) {
  throw new Error('PRIVATE_KEY not set in environment variables. Please create a .env file with your configuration.')
}

// Cliente público para lectura
export const publicClient = createPublicClient({
  chain: sepolia,
  transport: http(config.RPC_URL)
})

// Cliente con wallet para escritura
const account = privateKeyToAccount(config.PRIVATE_KEY)

export const walletClient = createWalletClient({
  account,
  chain: sepolia,
  transport: http(config.RPC_URL)
})

// Funciones de lectura del contrato
export async function hasAddressClaimed(address) {
  return await publicClient.readContract({
    address: config.CONTRACT_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'hasAddressClaimed',
    args: [address]
  })
}

export async function getTokenBalance(address) {
  return await publicClient.readContract({
    address: config.CONTRACT_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'balanceOf',
    args: [address]
  })
}

export async function getFaucetUsers() {
  return await publicClient.readContract({
    address: config.CONTRACT_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'getFaucetUsers'
  })
}

export async function getFaucetAmount() {
  return await publicClient.readContract({
    address: config.CONTRACT_ADDRESS,
    abi: FAUCET_TOKEN_ABI,
    functionName: 'getFaucetAmount'
  })
}

export async function getTokenInfo() {
  const [name, symbol] = await Promise.all([
    publicClient.readContract({
      address: config.CONTRACT_ADDRESS,
      abi: FAUCET_TOKEN_ABI,
      functionName: 'name'
    }),
    publicClient.readContract({
      address: config.CONTRACT_ADDRESS,
      abi: FAUCET_TOKEN_ABI,
      functionName: 'symbol'
    })
  ])
  
  return { name, symbol }
}

// Función de escritura: reclamar tokens
export async function claimTokens(userAddress) {
  try {
    // Primero verificamos si ya reclamó
    const hasClaimed = await hasAddressClaimed(userAddress)
    if (hasClaimed) {
      throw new Error('Address has already claimed tokens')
    }

    // Ejecutamos la transacción directamente con el walletClient
    // En Viem 2.x, el walletClient ya tiene la cuenta configurada
    const hash = await walletClient.writeContract({
      address: config.CONTRACT_ADDRESS,
      abi: FAUCET_TOKEN_ABI,
      functionName: 'claimTokens',
      args: [] // claimTokens no recibe argumentos
    })

    console.log(`Transaction sent: ${hash}`)

    // Esperamos la confirmación
    const receipt = await publicClient.waitForTransactionReceipt({ hash })

    console.log(`Transaction confirmed in block ${receipt.blockNumber}`)

    return {
      success: true,
      txHash: hash,
      blockNumber: receipt.blockNumber.toString(),
      status: receipt.status
    }
  } catch (error) {
    console.error('Error claiming tokens:', error)
    throw error
  }
}
