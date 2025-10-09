import { useAccount } from 'wagmi'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { faucetAPI } from '../services/api'
import { useAuth } from '../hooks/useAuth'
import { SEPOLIA_EXPLORER } from '../config/constants'

export function ClaimTokens() {
  const { address } = useAccount()
  const { isAuthenticated } = useAuth()
  const [hasClaimed, setHasClaimed] = useState(false)
  const [isClaiming, setIsClaiming] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [txHash, setTxHash] = useState<string | null>(null)
  const [faucetAmount, setFaucetAmount] = useState('1,000,000')

  // Cargar estado del usuario
  useEffect(() => {
    if (address && isAuthenticated) {
      loadUserStatus()
      loadFaucetInfo()
    }
  }, [address, isAuthenticated])

  const loadUserStatus = async () => {
    if (!address) return
    
    try {
      setIsLoading(true)
      const status = await faucetAPI.getStatus(address)
      setHasClaimed(status.hasClaimed)
    } catch (error: any) {
      console.error('Error loading status:', error)
      if (error.message.includes('Forbidden')) {
        toast.error('Error de autenticación')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const loadFaucetInfo = async () => {
    try {
      const info = await faucetAPI.getInfo()
      setFaucetAmount(Number(info.faucetAmountFormatted).toLocaleString('es-ES'))
    } catch (error) {
      console.error('Error loading faucet info:', error)
    }
  }

  const handleClaim = async () => {
    if (!isAuthenticated) {
      toast.error('Debes autenticarte primero con SIWE')
      return
    }

    if (hasClaimed) {
      toast.error('Ya has reclamado tokens anteriormente', { icon: '⚠️' })
      return
    }

    setIsClaiming(true)
    const loadingToast = toast.loading('Procesando reclamo...')

    try {
      const result = await faucetAPI.claimTokens()
      
      toast.dismiss(loadingToast)
      toast.success('¡Tokens reclamados exitosamente! 🎉', {
        duration: 5000,
        icon: '✅'
      })

      setTxHash(result.txHash)
      setHasClaimed(true)
      
      // Recargar estado después de 3 segundos
      setTimeout(() => loadUserStatus(), 3000)
    } catch (error: any) {
      toast.dismiss(loadingToast)
      console.error('Claim error:', error)
      
      if (error.message.includes('Already claimed')) {
        toast.error('Ya has reclamado tokens anteriormente')
        setHasClaimed(true)
      } else if (error.message.includes('Authentication')) {
        toast.error('Tu sesión expiró, autentica nuevamente')
      } else {
        toast.error(error.message || 'Error al reclamar tokens')
      }
    } finally {
      setIsClaiming(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg shadow-2xl border-2 border-emerald-500/30 p-6">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
        
        <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400 mb-4 flex items-center gap-2 font-mono">
          � RECLAMAR TOKENS
        </h2>
        <div className="p-6 bg-yellow-500/10 border-l-4 border-yellow-400 rounded-md text-center">
          <p className="text-yellow-300 font-bold mb-2 font-mono text-sm">
            🔐 AUTENTICACIÓN REQUERIDA
          </p>
          <p className="text-xs text-slate-300 font-mono">
            // Debes autenticarte con Sign-In with Ethereum (SIWE) para poder reclamar tokens.
            Haz clic en "Autenticar SIWE" arriba.
          </p>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg shadow-2xl border-2 border-emerald-500/30 p-6">
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-700 border-t-emerald-400"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg shadow-2xl border-2 border-emerald-500/30 p-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
      
      <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400 mb-6 flex items-center gap-2 font-mono">
        � RECLAMAR TOKENS
      </h2>

      <div className="mb-6">
        <div className="relative p-6 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-md border-2 border-emerald-400/50 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 to-blue-400/10 animate-pulse"></div>
          <p className="relative text-xs text-slate-400 mb-2 font-mono uppercase tracking-wider">Cantidad por reclamo</p>
          <p className="relative text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400 font-mono">
            {faucetAmount} Tokens
          </p>
        </div>
      </div>

      {hasClaimed ? (
        <div className="p-5 bg-emerald-500/10 border-l-4 border-emerald-400 rounded-md">
          <p className="text-emerald-300 font-bold flex items-center gap-2 font-mono text-sm">
            <span className="text-emerald-400">✅</span> YA HAS RECLAMADO TUS TOKENS
          </p>
          <p className="text-xs text-slate-400 mt-2 font-mono">
            // Solo puedes reclamar una vez por dirección
          </p>
        </div>
      ) : (
        <div>
          <button
            onClick={handleClaim}
            disabled={isClaiming}
            className={`relative w-full py-4 px-6 rounded-md font-black text-white transition-all duration-300 shadow-lg font-mono uppercase tracking-wider text-sm overflow-hidden ${
              isClaiming
                ? 'bg-slate-700 cursor-not-allowed'
                : 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-blue-500 hover:shadow-emerald-500/50 transform hover:-translate-y-1'
            }`}
          >
            {isClaiming ? '⏳ PROCESANDO...' : '🎁 RECLAMAR TOKENS GRATIS'}
          </button>

          {isClaiming && (
            <div className="mt-4 p-4 bg-blue-500/10 border-l-4 border-blue-400 rounded-md">
              <div className="flex items-center gap-3">
                <div className="animate-spin rounded-full h-5 w-5 border-4 border-slate-700 border-t-blue-400"></div>
                <p className="text-sm text-blue-300 font-mono">
                  // El backend está procesando tu transacción...
                </p>
              </div>
            </div>
          )}

          {txHash && (
            <div className="mt-4 p-4 bg-slate-900/80 rounded-md border border-emerald-500/30">
              <p className="text-xs text-slate-400 mb-2 font-mono uppercase tracking-wider">Hash de transacción:</p>
              <a
                href={`${SEPOLIA_EXPLORER}/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-emerald-400 hover:text-blue-400 font-mono break-all hover:underline transition-colors"
              >
                {txHash}
              </a>
            </div>
          )}
        </div>
      )}

      <div className="mt-4 p-4 bg-blue-500/10 border-l-4 border-blue-400 rounded-md">
        <p className="text-xs text-blue-300 font-mono">
          <span className="text-blue-400">💡</span> <strong>NUEVA ARQUITECTURA:</strong> El backend maneja las transacciones y paga el gas.
          No necesitas ETH en tu wallet, solo autentica con SIWE.
        </p>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
    </div>
  )
}
