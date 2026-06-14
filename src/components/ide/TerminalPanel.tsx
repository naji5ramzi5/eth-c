'use client'

import { useEffect, useRef } from 'react'
import { useIDEStore } from '@/store/ide-store'
import { Trash2, Terminal } from 'lucide-react'

export default function TerminalPanel() {
  const { terminalMessages, clearTerminal, terminalFontSize, showTerminal, addTerminalMessage } = useIDEStore()
  const scrollRef = useRef<HTMLDivElement>(null)
  const initialized = useRef(false)

  // Initialize terminal messages client-side only (avoids hydration mismatch)
  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
      addTerminalMessage('info', 'Terminal initialized')
      addTerminalMessage('success', 'Welcome to CODE COMPILER! Press Ctrl+S to compile your contracts.')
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
    info: 'ℹ',
    success: '✓',
    error: '✗',
    warning: '⚠',
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
  }

  return (
    <div className="bg-[#0D2C1A] border-t border-[#1B5E20] flex flex-col flex-shrink-0" style={{ height: '180px' }}>
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#1B5E20]/60 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Terminal size={13} className="text-[#4CAF50]" />
          <h3 className="text-xs font-semibold text-[#4CAF50]">Terminal</h3>
        </div>
        <button
          onClick={clearTerminal}
          className="p-1 text-[#4CAF50]/50 hover:text-[#4CAF50] rounded hover:bg-[#1B5E20]/40 transition-colors"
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
        {terminalMessages.map((msg) => (
          <div key={msg.id} className="flex items-start gap-2 py-0.5">
            <span className="text-[#4CAF50]/60 text-[10px] mt-0.5 font-mono flex-shrink-0 w-16">
              {formatTime(msg.timestamp)}
            </span>
            <span className={`flex-shrink-0 mt-0.5 text-[11px] ${typeStyles[msg.type]}`}>
              {typeIcons[msg.type]}
            </span>
            <span className={`font-mono break-all ${typeStyles[msg.type]}`}>{msg.message}</span>
          </div>
        ))}
      </div>
    </div>
  )
}