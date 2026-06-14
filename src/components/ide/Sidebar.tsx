'use client'

import { useIDEStore, type LeftPanel } from '@/store/ide-store'
import {
  FileText,
  Search,
  Bug,
  Wallet,
  Settings,
} from 'lucide-react'

const sidebarItems: { id: LeftPanel; icon: typeof FileText; label: string }[] = [
  { id: 'files', icon: FileText, label: 'File Explorer' },
  { id: 'search', icon: Search, label: 'Search' },
  { id: 'debugger', icon: Bug, label: 'Debugger' },
  { id: 'wallets', icon: Wallet, label: 'Wallets' },
  { id: 'settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  const { activeLeftPanel, setActiveLeftPanel, showLeftPanel, toggleLeftPanel } = useIDEStore()

  if (!showLeftPanel) return null

  return (
    <aside className="w-12 bg-[#252525] flex flex-col items-center py-2 gap-1 flex-shrink-0 border-r border-[#444]">
      {sidebarItems.map((item) => {
        const Icon = item.icon
        const isActive = activeLeftPanel === item.id
        return (
          <button
            key={item.id}
            onClick={() => {
              if (isActive && window.innerWidth < 768) {
                toggleLeftPanel()
              } else {
                setActiveLeftPanel(item.id)
              }
            }}
            className={`
              w-10 h-10 flex items-center justify-center rounded transition-all duration-150
              ${isActive
                ? 'bg-[#007ACC] text-white'
                : 'text-white/60 hover:text-white hover:bg-white/10'
              }
            `}
            title={item.label}
          >
            <Icon size={20} />
          </button>
        )
      })}
    </aside>
  )
}