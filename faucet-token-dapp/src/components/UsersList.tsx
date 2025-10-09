import { useState, useEffect } from 'react'
import { faucetAPI } from '../services/api'
import { SEPOLIA_EXPLORER } from '../config/constants'

export function UsersList() {
  const [users, setUsers] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadUsers()
    // Recargar cada 30 segundos
    const interval = setInterval(loadUsers, 30000)
    return () => clearInterval(interval)
  }, [])

  const loadUsers = async () => {
    try {
      setIsLoading(true)
      const data = await faucetAPI.getUsers()
      setUsers(data.users)
    } catch (error) {
      console.error('Error loading users:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  return (
    <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg shadow-2xl border-2 border-emerald-500/30 p-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
      
      <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400 mb-6 flex items-center gap-2 font-mono">
        👥 USUARIOS DEL FAUCET
      </h2>

      {isLoading ? (
        <div className="flex items-center justify-center p-12">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-slate-700 border-t-emerald-400"></div>
        </div>
      ) : users && users.length > 0 ? (
        <div>
          <p className="text-sm text-slate-300 mb-6 font-mono">
            Total de usuarios: <strong className="text-emerald-400">{users.length}</strong>
          </p>
          <div className="max-h-96 overflow-y-auto custom-scrollbar">
            <div className="space-y-3">
              {users.map((user, index) => (
                <div
                  key={user}
                  className="group relative p-4 bg-slate-900/80 hover:bg-slate-900 rounded-md transition-all border border-emerald-500/20 hover:border-emerald-400/50 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 to-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-black text-slate-500 w-10 font-mono">
                        #{String(index + 1).padStart(3, '0')}
                      </span>
                      <span className="font-mono text-sm text-emerald-400 group-hover:text-blue-400 transition-colors">
                        {formatAddress(user)}
                      </span>
                    </div>
                    <a
                      href={`${SEPOLIA_EXPLORER}/address/${user}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-slate-400 hover:text-emerald-400 hover:underline font-mono uppercase tracking-wider transition-colors"
                    >
                      Explorer →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center text-slate-400">
          <p className="text-lg font-mono">// No hay usuarios registrados todavía</p>
          <p className="text-sm mt-3 text-slate-500 font-mono">¡Sé el primero en reclamar tokens!</p>
        </div>
      )}
      
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
    </div>
  )
}
