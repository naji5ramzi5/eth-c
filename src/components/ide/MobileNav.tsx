'use client'

import { useIDEStore, type SidebarSection } from '@/store/ide-store'
import {
  FileText,
  Code2,
  Terminal,
  Diamond,
} from 'lucide-react'

const bottomTabs = [
  { id: 'sidebar' as const, label: 'Panel', icon: FileText },
  { id: 'editor' as const, label: 'Editor', icon: Code2 },
  { id: 'terminal' as const, label: 'Terminal', icon: Terminal },
]

export default function MobileNav() {
  const { mobileActiveView, setMobileActiveView, setActivePanel, activePanel } = useIDEStore()

  const handleTabClick = (tabId: 'sidebar' | 'editor' | 'terminal') => {
    if (tabId === 'sidebar') {
      // Toggle between deploy panel and no panel
      setActivePanel(activePanel === 'deploy' ? null : 'deploy')
    }
    setMobileActiveView(tabId)
  }

  return (
    <nav className="md:hidden flex border-t border-[#3C3C3C] bg-[#2D2D2D] flex-shrink-0">
      {bottomTabs.map((tab) => {
        const Icon = tab.icon
        const isActive = mobileActiveView === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`flex-1 flex flex-col items-center justify-center py-2.5 text-[10px] transition-colors ${
              isActive ? 'text-[#007ACC]' : 'text-[#657B83]'
            }`}
          >
            <Icon size={18} />
            <span className="mt-0.5">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}