'use client'

import { useIDEStore } from '@/store/ide-store'
import { Menu, ShieldCheck, WifiOff, PanelLeftClose, PanelBottomClose } from 'lucide-react'

declare global {
  interface Window {
    ethereum?: {
      isMetaMask?: boolean
      request: (args: { method: string; params?: any[] }) => Promise<any>
      on: (event: string, callback: (...args: any[]) => void) => void
      removeListener: (event: string, callback: (...args: any[]) => void) => void
      selectedAddress: string | null
    }
  }
}

export default function Header() {
  const {
    showLeftPanel,
    showTerminal,
    toggleLeftPanel,
    toggleTerminal,
    metamaskConnected,
    metamaskAddress,
    metamaskBalance,
    setMetaMaskConnected,
    disconnectMetaMask,
    addTerminalMessage,
  } = useIDEStore()

  const connectMetaMask = async () => {
    if (typeof window === 'undefined' || !window.ethereum) {
      addTerminalMessage('error', 'MetaMask is not installed. Please install MetaMask extension to connect.')
      return
    }

    addTerminalMessage('info', 'Connecting to MetaMask...')

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      })

      const balance = await window.ethereum.request({
        method: 'eth_getBalance',
        params: [accounts[0], 'latest'],
      })

      const chainId = await window.ethereum.request({
        method: 'eth_chainId',
      })

      const balanceInEth = (parseInt(balance, 16) / 1e18).toFixed(4)

      setMetaMaskConnected(true, accounts[0], balanceInEth, parseInt(chainId, 16))
      addTerminalMessage('success', `Connected to MetaMask: ${accounts[0].slice(0, 8)}...${accounts[0].slice(-6)} (${balanceInEth} ETH)`)
    } catch (error: any) {
      addTerminalMessage('error', `MetaMask connection failed: ${error.message || 'User rejected the request'}`)
    }
  }

  const handleDisconnect = () => {
    disconnectMetaMask()
    addTerminalMessage('warning', 'Disconnected from MetaMask.')
  }

  return (
    <header className="h-12 bg-[#2D2D2D] border-b border-[#444] flex items-center px-3 gap-3 flex-shrink-0 select-none">
      {/* Mobile menu */}
      <button className="md:hidden p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors">
        <Menu size={18} />
      </button>

      {/* Toggle left panel */}
      <button
        onClick={toggleLeftPanel}
        className="hidden md:flex p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors"
        title={showLeftPanel ? 'Hide Sidebar' : 'Show Sidebar'}
      >
        <PanelLeftClose size={18} />
      </button>

      {/* Logo / Title */}
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#007ACC]/20">
          <svg className="w-4 h-4 text-[#007ACC]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M16 18l6-6-6-6" />
            <path d="M8 6l-6 6 6 6" />
          </svg>
        </div>
        <span className="font-bold text-white text-sm tracking-wide hidden sm:inline">CODE COMPILER</span>
      </div>

      <div className="flex-1" />

      {/* MetaMask Connection */}
      <div className="flex items-center gap-2">
        {metamaskConnected ? (
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 bg-[#2E7D32]/20 border border-[#2E7D32]/40 rounded px-2.5 py-1">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[11px] text-green-400 font-medium">
                {metamaskAddress ? `${metamaskAddress.slice(0, 6)}...${metamaskAddress.slice(-4)}` : 'Connected'}
              </span>
              <span className="text-[11px] text-green-300/70">
                {metamaskBalance} ETH
              </span>
            </div>
            <button
              onClick={handleDisconnect}
              className="px-2.5 py-1 text-[11px] bg-[#3C3C3C] text-white/70 rounded hover:bg-[#555] hover:text-white transition-colors"
            >
              Disconnect
            </button>
          </div>
        ) : (
          <button
            onClick={connectMetaMask}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F6851B] text-white text-xs font-medium rounded hover:bg-[#E2761B] transition-colors"
          >
            <svg viewBox="0 0 27 33" className="w-4 h-4" fill="white">
              <path d="M25.166 1.2l-10.5 7.6 1.96-4.6zM3.4 1.2l8.52 12.52L1.5 13.5zM21.8 23.8l-2.84-4.4 8.64-2.5-2.42 3.6-3.38 3.3zM13.4 14.3l1.16 3.5-6.56 1.92 5.4-5.42zM20.16 6.36l-2.84 6.64-4.12-1.36 7-5.28zM8.32 24.56L6.08 30l-4.52-1.24 3.44-3.2 3.32-1zM23.5 16.1l-9.08 2.62-1.26-3.78L23.5 16.1zM6.96 18.1l-4.36 1.26L1.5 16.1l5.46 2zM7.28 17.56l5.68-1.66-2.32 6.86-3.36-5.2z" opacity=".6"/>
              <path d="M1.5 1.2l10.42 15.52-9.62-3.22L1.5 1.2zM23.5 1.2l-1.04 11.9-9.8 3.62L23.5 1.2zM13.5 22.76L15.72 30l-4.94-2.76 2.72-4.48zM6.08 30l1.16-3.56 3.24.92L6.08 30z" opacity=".8"/>
              <path d="M6.08 30l4.88-1.76 2.54 1.76L6.08 30zM23.5 1.2L14.66 16.72 13.4 14.3 23.5 1.2zM1.5 1.2l2.4 12.5.36.12L13.4 14.3 1.5 1.2z"/>
            </svg>
            Connect MetaMask
          </button>
        )}
      </div>

      {/* Status indicators */}
      <div className="hidden lg:flex items-center gap-2">
        <div className="bg-[#444]/60 rounded px-2 py-1 flex items-center gap-1.5 text-[11px] text-white/70">
          <WifiOff size={11} className="text-red-400" />
          <span>Not connected</span>
        </div>
        <div className="bg-[#444]/60 rounded px-2 py-1 flex items-center gap-1.5 text-[11px] text-white/70">
          <ShieldCheck size={11} className="text-green-400" />
          <span>SECURE</span>
        </div>
      </div>

      {/* Toggle terminal */}
      <button
        onClick={toggleTerminal}
        className="hidden md:flex p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors"
        title={showTerminal ? 'Hide Terminal' : 'Show Terminal'}
      >
        <PanelBottomClose size={18} />
      </button>
    </header>
  )
}