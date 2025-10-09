import { useAccount } from 'wagmi'
import { useState, useEffect } from 'react'
import { faucetAPI } from '../services/api'
import { useAuth } from '../hooks/useAuth'
import { FAUCET_TOKEN_ADDRESS, SEPOLIA_EXPLORER } from '../config/constants'

export function TokenInfo() {
  const { address } = useAccount()
  const { isAuthenticated } = useAuth()
  const [balance, setBalance] = useState('0')
  const [tokenInfo, setTokenInfo] = useState({ name: '', symbol: '' })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadData()
    // Recargar cada 10 segundos
    const interval = setInterval(loadData, 10000)
    return () => clearInterval(interval)
  }, [address, isAuthenticated])

  const loadData = async () => {
    try {
      setIsLoading(true)
      
      // Cargar info del token (público)
      const info = await faucetAPI.getInfo()
      setTokenInfo(info.token)

      // Cargar balance del usuario (si está autenticado)
      if (address && isAuthenticated) {
        const status = await faucetAPI.getStatus(address)
        setBalance(Number(status.balanceFormatted).toLocaleString('es-ES', {
          maximumFractionDigits: 2
        }))
      }
    } catch (error) {
      console.error('Error loading token info:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg shadow-2xl border-2 border-emerald-500/30 p-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
      
      <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400 mb-6 flex items-center gap-2 font-mono">
        💎 INFORMACIÓN DEL TOKEN
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative p-5 bg-slate-900/80 rounded-md border border-blue-400/30 overflow-hidden group hover:border-blue-400 transition-colors">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <p className="relative text-xs text-slate-400 mb-2 font-mono uppercase tracking-wider">Nombre</p>
          <p className="relative text-lg font-black text-blue-400 font-mono">
            {tokenInfo.name || 'Cargando...'}
          </p>
        </div>

        <div className="relative p-5 bg-slate-900/80 rounded-md border border-emerald-400/30 overflow-hidden group hover:border-emerald-400 transition-colors">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <p className="relative text-xs text-slate-400 mb-2 font-mono uppercase tracking-wider">Símbolo</p>
          <p className="relative text-lg font-black text-emerald-400 font-mono">
            {tokenInfo.symbol || 'Cargando...'}
          </p>
        </div>

        <div className="relative p-5 bg-slate-900/80 rounded-md border border-emerald-400/30 overflow-hidden group hover:border-emerald-400 transition-colors">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <p className="relative text-xs text-slate-400 mb-2 font-mono uppercase tracking-wider">Tu Balance</p>
          <p className="relative text-lg font-black text-emerald-400 font-mono">
            {isLoading ? (
              <span className="text-sm animate-pulse">Cargando...</span>
            ) : isAuthenticated ? (
              `${balance} ${tokenInfo.symbol || 'tokens'}`
            ) : (
              <span className="text-sm text-slate-500">// Autentica para ver</span>
            )}
          </p>
        </div>

        <div className="relative p-5 bg-slate-900/80 rounded-md border border-blue-400/30 overflow-hidden group hover:border-blue-400 transition-colors">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <p className="relative text-xs text-slate-400 mb-2 font-mono uppercase tracking-wider">Estado</p>
          <p className="relative text-lg font-black font-mono">
            {isAuthenticated ? <span className="text-emerald-400">🟢 CONECTADO</span> : <span className="text-red-400">🔴 NO AUTENTICADO</span>}
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-slate-900/80 rounded-md border border-emerald-500/30">
        <p className="text-xs text-slate-400 mb-2 font-mono uppercase tracking-wider">Contrato:</p>
        <a
          href={`${SEPOLIA_EXPLORER}/address/${FAUCET_TOKEN_ADDRESS}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-emerald-400 hover:text-blue-400 font-mono break-all hover:underline transition-colors"
        >
          {FAUCET_TOKEN_ADDRESS}
        </a>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
    </div>
  )
}
