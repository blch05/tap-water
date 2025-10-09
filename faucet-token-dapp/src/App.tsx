import { useAccount } from 'wagmi'
import { Layout } from './components/Layout'
import { WalletConnection } from './components/WalletConnection'
import { TokenInfo } from './components/TokenInfo'
import { ClaimTokens } from './components/ClaimTokens'
import { UsersList } from './components/UsersList'

function App() {
  const { isConnected } = useAccount()

  return (
    <Layout>
      <div className="space-y-8">
        {/* Wallet Connection Section */}
        <WalletConnection />

        {/* Main Content - Only show if wallet is connected */}
        {isConnected && (
          <>
            {/* Token Info Section */}
            <TokenInfo />

            {/* Claim Tokens Section - Requires authentication */}
            <ClaimTokens />

            {/* Users List Section */}
            <UsersList />
          </>
        )}

        {/* Info Card for non-connected users */}
        {!isConnected && (
          <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-lg shadow-2xl border-2 border-emerald-500/30 p-8">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
            
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400 mb-6 font-mono">
              📚 SYSTEM INFO // FAUCET TOKEN + SIWE
            </h2>
            
            <div className="space-y-4 text-slate-300">
              <p className="text-sm leading-relaxed">
                FaucetToken es un token ERC20 desplegado en la red de prueba Sepolia 
                que te permite reclamar tokens gratis usando autenticación Sign-In with Ethereum (SIWE).
              </p>
              
              <div className="bg-slate-900/80 p-5 rounded-md border-l-4 border-blue-400">
                <h3 className="font-bold text-blue-400 mb-3 font-mono text-sm tracking-wide">✨ NUEVA ARQUITECTURA:</h3>
                <ul className="space-y-2 text-xs font-mono">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">▸</span>
                    <span>Backend Node.js/Express maneja las transacciones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">▸</span>
                    <span>Autenticación segura con Sign-In with Ethereum (SIWE)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">▸</span>
                    <span>JWT tokens para sesiones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">▸</span>
                    <span>El backend paga el gas - ¡No necesitas ETH!</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">▸</span>
                    <span>API RESTful protegida con rate limiting</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-slate-900/80 p-5 rounded-md border-l-4 border-emerald-400">
                <h3 className="font-bold text-emerald-400 mb-3 font-mono text-sm tracking-wide">🎯 BENEFICIOS:</h3>
                <ul className="space-y-2 text-xs font-mono">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-0.5">▸</span>
                    <span>No necesitas ETH en tu wallet</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-0.5">▸</span>
                    <span>Autenticación segura sin exponer claves privadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-0.5">▸</span>
                    <span>El backend controla el gas y las transacciones</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-0.5">▸</span>
                    <span>Sesiones con JWT (24 horas)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-0.5">▸</span>
                    <span>Rate limiting para prevenir abuso</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-slate-900/80 p-5 rounded-md border-l-4 border-slate-500">
                <h3 className="font-bold text-slate-400 mb-3 font-mono text-sm tracking-wide">📝 PROCEDIMIENTO:</h3>
                <ul className="space-y-2 text-xs font-mono">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold mt-0.5">1.</span>
                    <span>Conectar wallet (MetaMask, WalletConnect, etc.)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold mt-0.5">2.</span>
                    <span>Autenticar con Sign-In with Ethereum (SIWE)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold mt-0.5">3.</span>
                    <span>Firmar mensaje de autenticación</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold mt-0.5">4.</span>
                    <span>¡Reclamar 1,000,000 tokens sin gastar gas!</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default App
