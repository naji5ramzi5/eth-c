'use client'

import { useIDEStore, type SidebarSection } from '@/store/ide-store'
import {
  FileText,
  Code2,
  Terminal,
} from 'lucide-react'

const bottomTabs = [
  { id: 'sidebar' as const, label: 'Sidebar', icon: FileText },
  { id: 'editor' as const, label: 'Editor', icon: Code2 },
  { id: 'terminal' as const, label: 'Terminal', icon: Terminal },
]

export default function MobileNav() {
  const { mobileActiveView, setMobileActiveView } = useIDEStore()

  return (
    <nav className="md:hidden flex border-t border-[#444] bg-[#252525] flex-shrink-0">
      {bottomTabs.map((tab) => {
        const Icon = tab.icon
        const isActive = mobileActiveView === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => setMobileActiveView(tab.id)}
            className={`flex-1 flex flex-col items-center justify-center py-2 text-[10px] transition-colors ${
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