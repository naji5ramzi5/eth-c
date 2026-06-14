'use client'

import { useIDEStore } from '@/store/ide-store'
import { Wallet, Copy, Check, ExternalLink } from 'lucide-react'
import { useState } from 'react'

export default function WalletPanel() {
  const { accounts, selectedAccount, setSelectedAccount } = useIDEStore()
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)

  const copyAddress = (idx: number, addr: string) => {
    navigator.clipboard.writeText(addr)
    setCopiedIdx(idx)
    setTimeout(() => setCopiedIdx(null), 2000)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-[#444] flex-shrink-0">
        <h3 className="text-sm font-semibold text-white">Wallets</h3>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
        <p className="text-xs text-[#ABB2BF] mb-2">Available Accounts ({accounts.length})</p>
        {accounts.map((acc, i) => {
          const balance = (100 - i * 5).toFixed(1)
          const isSelected = acc === selectedAccount
          return (
            <div
              key={acc}
              onClick={() => setSelectedAccount(acc)}
              className={`p-2.5 rounded border cursor-pointer transition-colors ${
                isSelected
                  ? 'bg-[#007ACC]/20 border-[#007ACC]/50'
                  : 'bg-[#3C3C3C]/30 border-[#555]/30 hover:bg-[#3C3C3C]/60 hover:border-[#555]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Wallet size={13} className={isSelected ? 'text-[#007ACC]' : 'text-[#657B83]'} />
                  <span className="text-xs text-white/60">Account {i + 1}</span>
                  {isSelected && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#007ACC] text-white">ACTIVE</span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => { e.stopPropagation(); copyAddress(i, acc) }}
                    className="p-1 text-white/30 hover:text-white rounded transition-colors"
                  >
                    {copiedIdx === i ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                  </button>
                </div>
              </div>
              <p className="text-[11px] font-mono text-[#ABB2BF] truncate">{acc}</p>
              <p className="text-[11px] text-green-400 mt-1">{balance} ETH</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}