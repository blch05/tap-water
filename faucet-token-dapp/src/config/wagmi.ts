import { createWeb3Modal } from '@web3modal/wagmi/react'
import { defaultWagmiConfig } from '@web3modal/wagmi/react/config'
import { sepolia } from 'wagmi/chains'
import { http } from 'viem'

// 1. Get projectId from https://cloud.walletconnect.com
// Configura tu VITE_WALLETCONNECT_PROJECT_ID en un archivo .env
const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || 'YOUR_PROJECT_ID'

if (projectId === 'YOUR_PROJECT_ID') {
  console.warn(
    '⚠️ IMPORTANTE: Configura tu WalletConnect Project ID en el archivo .env\n' +
    'Visita: https://cloud.walletconnect.com para obtener uno gratis'
  )
}

// 2. Create wagmiConfig
const metadata = {
  name: 'FaucetToken dApp',
  description: 'Reclama tus tokens FaucetToken en Sepolia',
  url: 'https://faucet-token.app',
  icons: ['https://avatars.githubusercontent.com/u/37784886']
}

const chains = [sepolia] as const

export const config = defaultWagmiConfig({
  chains,
  projectId,
  metadata,
  transports: {
    [sepolia.id]: http('https://ethereum-sepolia-rpc.publicnode.com')
  }
})

// 3. Create modal
createWeb3Modal({
  wagmiConfig: config,
  projectId,
  enableAnalytics: true,
  enableOnramp: true
})
