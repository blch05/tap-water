import { useAccount, useDisconnect } from 'wagmi'
import { useWeb3Modal } from '@web3modal/wagmi/react'
import { useAuth } from '../hooks/useAuth'

export function WalletConnection() {
  const { address, isConnected, chain } = useAccount()
  const { disconnect } = useDisconnect()
  const { open } = useWeb3Modal()
  const { isAuthenticated, isAuthenticating, signIn, signOut } = useAuth()

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const handleDisconnect = () => {
    signOut()
    disconnect()
  }

  if (!isConnected) {
    return (
      <div className="relative flex flex-col items-center justify-center gap-6 p-12 bg-slate-800/50 backdrop-blur-sm rounded-lg shadow-2xl border-2 border-emerald-500/30 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
        
        <div className="text-center mb-2">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-400 to-emerald-400 mb-3 font-mono tracking-tight">
            � TAP WATER FAUCET
          </h2>
          <p className="text-slate-300 text-sm font-mono">
            // Conecta tu wallet y autentica con SIWE para reclamar tokens gratis
          </p>
        </div>
        
        <button
          onClick={() => open()}
          className="group relative px-10 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold rounded-md hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-emerald-500/50 transform hover:-translate-y-1 font-mono uppercase tracking-wider text-sm"
        >
          <span className="relative z-10">🔌 CONECTAR WALLET</span>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity rounded-md"></div>
        </button>
      </div>
    )
  }

  return (
    <div className="relative flex flex-col gap-4 p-6 bg-slate-800/50 backdrop-blur-sm rounded-lg shadow-2xl border-2 border-emerald-500/30">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
      
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs text-slate-500 mb-1 font-mono uppercase tracking-wider">Wallet Conectada</p>
          <p className="text-lg font-bold text-emerald-400 font-mono">
            {formatAddress(address!)}
          </p>
          {chain && (
            <p className="text-xs text-slate-400 mt-1 font-mono">
              Red: <span className="text-blue-400">{chain.name}</span>
            </p>
          )}
        </div>
        <div className="flex gap-2">
          {!isAuthenticated && (
            <button
              onClick={signIn}
              disabled={isAuthenticating}
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-md transition-all duration-300 text-xs font-bold font-mono uppercase tracking-wider disabled:bg-slate-600 disabled:cursor-not-allowed shadow-lg hover:shadow-emerald-500/50"
            >
              {isAuthenticating ? '⏳ Autenticando...' : '🔐 Autenticar SIWE'}
            </button>
          )}
          <button
            onClick={handleDisconnect}
            className="px-5 py-2.5 bg-slate-700 hover:bg-red-600 text-white rounded-md transition-all duration-300 text-xs font-bold font-mono uppercase tracking-wider shadow-lg"
          >
            ✖ Desconectar
          </button>
        </div>
      </div>

      {/* Estado de autenticación */}
      {isAuthenticated ? (
        <div className="p-4 bg-emerald-500/10 border-l-4 border-emerald-400 rounded-md">
          <p className="text-sm text-emerald-300 flex items-center gap-2 font-mono">
            <span className="text-emerald-400">✅</span> 
            <strong>AUTENTICADO</strong> 
            <span className="text-slate-400">// Puedes interactuar con el faucet</span>
          </p>
        </div>
      ) : (
        <div className="p-4 bg-yellow-500/10 border-l-4 border-yellow-400 rounded-md">
          <p className="text-sm text-yellow-300 font-mono">
            <span className="text-yellow-400">⚠️</span> 
            <strong> NO AUTENTICADO</strong> 
            <span className="text-slate-400"> // Haz clic en "Autenticar SIWE"</span>
          </p>
        </div>
      )}

      {chain?.id !== 11155111 && (
        <div className="p-4 bg-red-500/10 border-l-4 border-red-400 rounded-md">
          <p className="text-sm text-red-300 font-mono">
            <span className="text-red-400">⚠️</span> 
            <strong> RED INCORRECTA</strong> 
            <span className="text-slate-400"> // Cambia a Sepolia Testnet</span>
          </p>
        </div>
      )}
      
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
    </div>
  )
}
