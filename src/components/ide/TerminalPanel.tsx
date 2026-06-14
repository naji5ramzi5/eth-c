'use client'

import { useEffect, useRef } from 'react'
import { useIDEStore } from '@/store/ide-store'
import { Trash2, ChevronDown } from 'lucide-react'

export default function TerminalPanel() {
  const { terminalMessages, clearTerminal, terminalFontSize, showTerminal } = useIDEStore()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [terminalMessages])

  if (!showTerminal) return null

  const typeStyles = {
    info: 'text-[#ABB2BF]',
    success: 'text-green-400',
    error: 'text-red-400',
    warning: 'text-yellow-400',
  }

  const typeIcons = {
    info: 'ℹ',
    success: '✓',
    error: '✗',
    warning: '⚠',
  }

  return (
    <div className="bg-[#1E1E1E] border-t border-[#444] flex flex-col flex-shrink-0" style={{ height: '180px' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#444] flex-shrink-0">
        <h3 className="text-xs font-semibold text-white">Terminal</h3>
        <div className="flex items-center gap-1">
          <button
            onClick={clearTerminal}
            className="p-1 text-white/40 hover:text-white rounded hover:bg-white/10 transition-colors"
            title="Clear terminal"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-2 custom-scrollbar"
        style={{ fontSize: `${terminalFontSize}px` }}
      >
        {terminalMessages.map((msg) => (
          <div key={msg.id} className={`flex items-start gap-2 py-0.5 ${typeStyles[msg.type]}`}>
            <span className="flex-shrink-0 mt-0.5 text-[10px]">{typeIcons[msg.type]}</span>
            <span className="font-mono break-all">{msg.message}</span>
          </div>
        ))}
      </div>
    </div>
  )
}