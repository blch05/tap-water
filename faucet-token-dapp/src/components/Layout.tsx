import type { ReactNode } from 'react'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900">
      <div className="fixed inset-0 opacity-5" style={{
        backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(255, 255, 255, 0.03) 50px, rgba(255, 255, 255, 0.03) 51px), repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(255, 255, 255, 0.03) 50px, rgba(255, 255, 255, 0.03) 51px)`
      }}></div>

      <nav className="relative bg-gradient-to-r from-slate-800 via-gray-800 to-slate-800 shadow-2xl border-b-4 border-emerald-500/50">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full"></div>
                <span className="relative text-5xl drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]"></span>
              </div>
              <div className="relative">
                <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-200 via-emerald-400 to-blue-400 drop-shadow-lg tracking-tight">
                  TAP WATER
                </h1>
                <p className="text-xs text-emerald-400/80 font-mono tracking-widest uppercase">
                  // Crypto Faucet System
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <a
                href="https://sepolia.etherscan.io/address/0x3e2117c19a921507ead57494bbf29032f33c7412"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative text-sm text-slate-400 hover:text-blue-400 transition-all duration-300 font-mono uppercase tracking-wider"
              >
                <span className="relative z-10"> Contract</span>
                <div className="absolute inset-0 bg-blue-500/10 scale-0 group-hover:scale-100 transition-transform rounded"></div>
              </a>
              <a
                href="https://cloud.google.com/application/web3/faucet/ethereum/sepolia"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative text-sm text-slate-400 hover:text-emerald-400 transition-all duration-300 font-mono uppercase tracking-wider"
              >
                <span className="relative z-10"> Get ETH</span>
                <div className="absolute inset-0 bg-emerald-500/10 scale-0 group-hover:scale-100 transition-transform rounded"></div>
              </a>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"></div>
      </nav>

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {children}
      </main>

      <footer className="relative bg-gradient-to-r from-slate-800 via-gray-900 to-slate-800 border-t-2 border-emerald-500/30 mt-16">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col items-center space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <p className="text-sm text-slate-400 font-mono">
                 TAP WATER <span className="text-emerald-400">v1.0</span> | Sepolia Testnet
              </p>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            </div>
            <p className="text-xs text-slate-500 font-mono">
              POWERED BY: <span className="text-emerald-400">Wagmi</span> + <span className="text-blue-400">Viem</span> + <span className="text-emerald-400">SIWE</span>
            </p>
            <p className="text-xs text-slate-600">
              Built with love for Web3 community
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}