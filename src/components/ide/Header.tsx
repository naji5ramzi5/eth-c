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
              <svg viewBox="0 0 40 40" className="w-3.5 h-3.5 flex-shrink-0" fill="none">
                <path d="M36.8 3.2L22.4 13.6l2.8-6.4L36.8 3.2z" fill="#4CAF50"/>
                <path d="M3.2 3.2l14.3 10.4-2.6-6.4L3.2 3.2z" fill="#4CAF50"/>
                <path d="M31.2 27.6l-3.6 5.6 7.6 2.1 2.2-7.5-6.2-.2zM2.6 27.8l2.2 7.5 7.6-2.1-3.6-5.6-6.2.2z" fill="#4CAF50"/>
                <path d="M12 17.6l-2.2 3.2 7.5.4-.2-8L12 17.6zM28 17.6l-5.2-3.6-.2 8 7.5-.4L28 17.6z" fill="#4CAF50"/>
                <path d="M23.4 25.6l-.8 4 1.2.8 2.6-1.2-.2-2.6-2.8-1zM12.8 24.4l-2.8 1-.2 2.6 2.6 1.2 1.2-.8-.8-4z" fill="#4CAF50"/>
                <path d="M23.6 31l-1-1.2-1.6.8 2.6.4zM17.6 29.8l-1.6-.8-1 1.2 2.6-.4z" fill="#4CAF50"/>
              </svg>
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
            <svg viewBox="0 0 40 40" className="w-5 h-5 flex-shrink-0" fill="none">
              <path d="M36.8 3.2L22.4 13.6l2.8-6.4L36.8 3.2z" fill="#E2761B" stroke="#E2761B" strokeWidth=".1"/>
              <path d="M3.2 3.2l14.3 10.4-2.6-6.4L3.2 3.2z" fill="#E4761B" stroke="#E4761B" strokeWidth=".1"/>
              <path d="M31.2 27.6l-3.6 5.6 7.6 2.1 2.2-7.5-6.2-.2zM2.6 27.8l2.2 7.5 7.6-2.1-3.6-5.6-6.2.2z" fill="#E4761B" stroke="#E4761B" strokeWidth=".1"/>
              <path d="M12 17.6l-2.2 3.2 7.5.4-.2-8L12 17.6zM28 17.6l-5.2-3.6-.2 8 7.5-.4L28 17.6z" fill="#E4761B" stroke="#E4761B" strokeWidth=".1"/>
              <path d="M12.4 33.2l4.6-2.2-4-3.2-.6 5.4zM23 31l4.6 2.2-.6-5.4-4 3.2z" fill="#E4761B" stroke="#E4761B" strokeWidth=".1"/>
              <path d="M27.6 33.2l-4.6-2.2.4 3 .1 1.4 4.1-2.2zM12.4 33.2l4.1 2.2.1-1.4.4-3-4.6 2.2z" fill="#D7C1B3" stroke="#D7C1B3" strokeWidth=".1"/>
              <path d="M16.6 25.6l-3.8-1.2 2.6-1.2 1.2 2.4zM23.4 25.6l1.2-2.4 2.6 1.2-3.8 1.2z" fill="#233447" stroke="#233447" strokeWidth=".1"/>
              <path d="M12.4 33.2l.6-5.6-4.2.2 3.6 5.4zM27 27.6l.6 5.6 3.6-5.4-4.2-.2zM31.2 20.8l-7.5.4.6 4.4 1.2-2.4 2.6 1.2 3.1-3.6zM12.8 24.4l2.6-1.2 1.2 2.4.6-4.4-7.5-.4 3.1 3.6z" fill="#CD6116" stroke="#CD6116" strokeWidth=".1"/>
              <path d="M9.6 20.8l3.2 6.2-.2-2.6-3-3.6zM28 24.4l-.2 2.6 3.2-6.2-3 3.6zM17.2 21.2l-.6 4.4.8 4 .2-5.2-.4-3.2zM22.8 21.2l-.4 3.2.2 5.2.8-4 .6-4.4z" fill="#E4751F" stroke="#E4751F" strokeWidth=".1"/>
              <path d="M23.4 25.6l-.8 4 1.2.8 2.6-1.2-.2-2.6-2.8-1zM12.8 24.4l-2.8 1-.2 2.6 2.6 1.2 1.2-.8-.8-4z" fill="#F6851B" stroke="#F6851B" strokeWidth=".1"/>
              <path d="M23.6 31l-.4-3-4 3 1.6.8 2.8-.8zM12.4 31l2.8.8 1.6-.8-4-3-.4 3z" fill="#C0AD9E" stroke="#C0AD9E" strokeWidth=".1"/>
              <path d="M27.6 33.2l-.6-5.6-.4 2.8 1 .4zM13.4 30.4l-.4-2.8-.6 5.6 1-.4zM23.2 29l-1.2.8.8 2 2.6-1.6-2.2-1.2zM17.6 29l-2.2 1.2 2.6 1.6.8-2-1.2-.8z" fill="#161616" stroke="#161616" strokeWidth=".1"/>
              <path d="M23.6 31l-1-1.2-1.6.8 2.6.4zM17.6 29.8l-1.6-.8-1 1.2 2.6-.4z" fill="#763D16" stroke="#763D16" strokeWidth=".1"/>
            </svg>
            <span className="text-white font-medium">Connect</span>
            <span className="text-white/80">MetaMask</span>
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