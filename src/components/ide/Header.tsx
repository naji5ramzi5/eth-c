'use client'

import { useIDEStore } from '@/store/ide-store'
import { PanelBottomClose } from 'lucide-react'

export default function Header() {
  const { showTerminal, toggleTerminal, metamaskConnected, metamaskAddress, metamaskBalance } = useIDEStore()

  return (
    <>
      {/* Main Header */}
      <header className="bg-[#2D2D2D] border-b border-[#3C3C3C] flex items-center px-4 h-10 flex-shrink-0 select-none">
        {/* Diamond Logo + Title */}
        <div className="flex items-center gap-2.5">
          <svg className="w-5 h-5 text-[#007ACC] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3h12l4 6-10 13L2 9Z" />
            <path d="M11 3l1 11-5 6" />
            <path d="M13 3l-1 11 5 6" />
          </svg>
          <span className="font-bold text-white text-[13px] tracking-wide">
            Solidity Compiler - Smart-Contract EVM Deployer for ERC-20 Developers (v1.13)
          </span>
        </div>

        <div className="flex-1" />

        {/* MetaMask connected info */}
        {metamaskConnected && metamaskAddress && (
          <div className="hidden lg:flex items-center gap-1.5 bg-[#2E7D32]/15 border border-[#2E7D32]/30 rounded-full px-2.5 py-1">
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
          className="hidden md:flex p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded transition-colors ml-1"
          title={showTerminal ? 'Hide Terminal' : 'Show Terminal'}
        >
          <PanelBottomClose size={16} />
        </button>
      </header>

      {/* Info bar */}
      <div className="bg-[#252525] border-b border-[#3C3C3C] px-4 py-1.5 flex items-center gap-2 flex-shrink-0 select-none">
        <svg className="w-3.5 h-3.5 text-[#ABB2BF] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        <span className="text-[11px] text-[#ABB2BF]">Per guidelines, all links are listed in the video description.</span>
      </div>
    </>
  )
}