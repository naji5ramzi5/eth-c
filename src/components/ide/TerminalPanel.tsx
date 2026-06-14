'use client'

import { useEffect, useRef, useState } from 'react'
import { useIDEStore } from '@/store/ide-store'
import { Trash2, Terminal, Copy, Check, ExternalLink } from 'lucide-react'

export default function TerminalPanel() {
  const { terminalMessages, clearTerminal, terminalFontSize, showTerminal, addTerminalMessage } = useIDEStore()
  const scrollRef = useRef<HTMLDivElement>(null)
  const initialized = useRef(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Initialize terminal messages client-side only (avoids hydration mismatch)
  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
      addTerminalMessage('info', 'Terminal initialized. Connect MetaMask via Injected Provider to begin.')
    }
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [terminalMessages])

  if (!showTerminal) return null

  const typeStyles = {
    info: 'text-[#5C9FFF]',
    success: 'text-[#4CAF50]',
    error: 'text-[#EF5350]',
    warning: 'text-[#FFC107]',
  }

  const typeIcons = {
    info: '\u2139',
    success: '\u2713',
    error: '\u2717',
    warning: '\u26A0',
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' })
  }

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  // Parse message for special content (tx hash, etherscan links)
  const parseMessage = (msg: { id: string; type: string; message: string; timestamp: Date }) => {
    const isTxHash = msg.message.startsWith('Transaction Hash:')
    const isEtherscanTx = msg.message.startsWith('Etherscan Transaction:')
    const isEtherscanContract = msg.message.startsWith('Contract on Etherscan:')
    const isConfirmed = msg.message.startsWith('Confirmed transaction')

    if (isTxHash) {
      const hash = msg.message.replace('Transaction Hash:', '').trim()
      return (
        <div className="flex items-start gap-2 py-0.5" key={msg.id}>
          <span className="text-[#5C9FFF]/50 text-[10px] mt-0.5 font-mono flex-shrink-0 w-20">
            [{formatTime(msg.timestamp)}]
          </span>
          <span className="flex-shrink-0 mt-0.5 text-[11px] text-[#5C9FFF]">
            <ExternalLink size={11} className="inline" />
          </span>
          <span className="text-[11px] text-[#5C9FFF] mr-1">Transaction Hash:</span>
          <span className="text-[11px] text-white/90 font-mono break-all flex-1">{hash}</span>
          <button
            onClick={() => copyToClipboard(hash, msg.id)}
            className="p-0.5 text-white/30 hover:text-white/70 rounded transition-colors flex-shrink-0"
            title="Copy hash"
          >
            {copiedId === msg.id ? <Check size={11} className="text-green-400" /> : <Copy size={11} />}
          </button>
        </div>
      )
    }

    if (isEtherscanTx) {
      return (
        <div className="flex items-start gap-2 py-0.5" key={msg.id}>
          <span className="text-[#5C9FFF]/50 text-[10px] mt-0.5 font-mono flex-shrink-0 w-20">
            [{formatTime(msg.timestamp)}]
          </span>
          <span className="flex-shrink-0 mt-0.5 text-[11px] text-[#5C9FFF]">
            <ExternalLink size={11} className="inline" />
          </span>
          <span className="text-[11px] text-[#5C9FFF]">Etherscan Transaction: </span>
          <span className="text-[11px] text-[#5C9FFF] underline cursor-pointer hover:text-[#7DB8FF]">View Transaction on Etherscan</span>
        </div>
      )
    }

    if (isEtherscanContract) {
      return (
        <div className="flex items-start gap-2 py-0.5" key={msg.id}>
          <span className="text-[#5C9FFF]/50 text-[10px] mt-0.5 font-mono flex-shrink-0 w-20">
            [{formatTime(msg.timestamp)}]
          </span>
          <span className="flex-shrink-0 mt-0.5 text-[11px] text-[#5C9FFF]">
            <ExternalLink size={11} className="inline" />
          </span>
          <span className="text-[11px] text-[#5C9FFF]">Contract on Etherscan: </span>
          <span className="text-[11px] text-[#5C9FFF] underline cursor-pointer hover:text-[#7DB8FF]">View Contract on Etherscan</span>
        </div>
      )
    }

    if (isConfirmed) {
      return (
        <div className="flex items-start gap-2 py-0.5" key={msg.id}>
          <span className="text-[#4CAF50]/50 text-[10px] mt-0.5 font-mono flex-shrink-0 w-20">
            [{formatTime(msg.timestamp)}]
          </span>
          <span className="flex-shrink-0 mt-0.5 text-[11px] text-[#4CAF50]">
            {typeIcons[msg.type as keyof typeof typeIcons]}
          </span>
          <span className="text-[11px] text-[#4CAF50] font-medium">{msg.message}</span>
        </div>
      )
    }

    return (
      <div className="flex items-start gap-2 py-0.5" key={msg.id}>
        <span className="text-white/30 text-[10px] mt-0.5 font-mono flex-shrink-0 w-20">
          [{formatTime(msg.timestamp)}]
        </span>
        <span className={`flex-shrink-0 mt-0.5 text-[11px] ${typeStyles[msg.type as keyof typeof typeStyles]}`}>
          {typeIcons[msg.type as keyof typeof typeIcons]}
        </span>
        <span className={`font-mono break-all text-[11px] ${typeStyles[msg.type as keyof typeof typeStyles]}`}>{msg.message}</span>
      </div>
    )
  }

  return (
    <div className="bg-[#1E1E1E] border-t border-[#3C3C3C] flex flex-col flex-shrink-0" style={{ height: '200px' }}>
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#3C3C3C]/60 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Terminal size={13} className="text-white/60" />
          <h3 className="text-xs font-semibold text-white/80">Terminal</h3>
        </div>
        <button
          onClick={clearTerminal}
          className="p-1 text-white/30 hover:text-white/70 rounded hover:bg-white/5 transition-colors"
          title="Clear terminal"
        >
          <Trash2 size={13} />
        </button>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-2 custom-scrollbar"
        style={{ fontSize: `${terminalFontSize}px` }}
      >
        {terminalMessages.map((msg) => parseMessage(msg))}
      </div>
    </div>
  )
}