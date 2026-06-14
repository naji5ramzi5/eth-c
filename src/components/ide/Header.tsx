'use client'

import { useIDEStore } from '@/store/ide-store'
import { PanelBottomClose } from 'lucide-react'

export default function Header() {
  const { showTerminal, toggleTerminal, metamaskConnected, metamaskAddress, metamaskBalance } = useIDEStore()

  return (
    <header className="h-10 bg-[#2D2D2D] border-b border-[#3C3C3C] flex items-center px-4 gap-3 flex-shrink-0 select-none">
      {/* Logo / Title */}
      <div className="flex items-center gap-2.5">
        <svg className="w-4.5 h-4.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
        <span className="font-bold text-white text-sm tracking-wider">REMIX COMPILER</span>
      </div>

      <div className="flex-1" />

      {/* MetaMask connected info */}
      {metamaskConnected && metamaskAddress && (
        <div className="hidden sm:flex items-center gap-1.5 bg-[#2E7D32]/15 border border-[#2E7D32]/30 rounded-full px-2.5 py-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
          <span className="text-[11px] text-green-400 font-medium font-mono">
            {metamaskAddress.slice(0, 6)}...{metamaskAddress.slice(-4)}
          </span>
          <span className="text-[11px] text-green-300/60">
            {metamaskBalance} ETH
          </span>
        </div>
      )}

      {/* Status indicators */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 bg-[#2E7D32]/15 border border-[#2E7D32]/30 rounded-full px-2.5 py-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-[11px] text-green-400 font-medium">Ethereum Mainnet</span>
        </div>
        <div className="flex items-center gap-1.5 bg-[#2E7D32]/15 border border-[#2E7D32]/30 rounded-full px-2.5 py-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
          <span className="text-[11px] text-green-400 font-medium">SECURE</span>
        </div>
      </div>

      {/* Toggle terminal */}
      <button
        onClick={toggleTerminal}
        className="hidden md:flex p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded transition-colors"
        title={showTerminal ? 'Hide Terminal' : 'Show Terminal'}
      >
        <PanelBottomClose size={16} />
      </button>
    </header>
  )
}