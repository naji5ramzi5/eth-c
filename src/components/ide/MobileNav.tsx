'use client'

import { useIDEStore, type LeftPanel, type RightPanelTab } from '@/store/ide-store'
import {
  FileText,
  Code2,
  Rocket,
  Bug,
  Settings,
} from 'lucide-react'

const bottomTabs = [
  { id: 'files' as const, label: 'Files', icon: FileText },
  { id: 'editor' as const, label: 'Editor', icon: Code2 },
  { id: 'compiler' as const, label: 'Compile', icon: Settings },
  { id: 'deploy' as const, label: 'Deploy', icon: Rocket },
  { id: 'debugger' as const, label: 'Debug', icon: Bug },
]

export default function MobileNav() {
  const { mobileActiveView, setMobileActiveView, setActiveLeftPanel, setActiveRightPanel } = useIDEStore()

  const handleTab = (id: string) => {
    switch (id) {
      case 'files':
        setActiveLeftPanel('files')
        setMobileActiveView('files')
        break
      case 'editor':
        setMobileActiveView('editor')
        break
      case 'compiler':
        setActiveRightPanel('compiler')
        setMobileActiveView('panel')
        break
      case 'deploy':
        setActiveRightPanel('deploy')
        setMobileActiveView('panel')
        break
      case 'debugger':
        setActiveRightPanel('debugger')
        setMobileActiveView('panel')
        break
    }
  }

  return (
    <nav className="md:hidden flex border-t border-[#444] bg-[#252525] flex-shrink-0">
      {bottomTabs.map((tab) => {
        const Icon = tab.icon
        const isActive = tab.id === 'editor'
          ? mobileActiveView === 'editor'
          : tab.id === 'files'
          ? mobileActiveView === 'files'
          : mobileActiveView === 'panel' &&
            ((tab.id === 'compiler' && useIDEStore.getState().activeRightPanel === 'compiler') ||
             (tab.id === 'deploy' && useIDEStore.getState().activeRightPanel === 'deploy') ||
             (tab.id === 'debugger' && useIDEStore.getState().activeRightPanel === 'debugger'))
        return (
          <button
            key={tab.id}
            onClick={() => handleTab(tab.id)}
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