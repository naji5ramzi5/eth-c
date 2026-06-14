'use client'

import { useIDEStore, type SidebarSection } from '@/store/ide-store'
import {
  FileText,
  Search,
  RefreshCw,
  Diamond,
  Bug,
  BarChart3,
  Settings,
} from 'lucide-react'
import DeployPanel from './DeployPanel'
import FileExplorer from './FileExplorer'
import SearchPanel from './SearchPanel'
import SolidityCompiler from './SolidityCompiler'
import DebuggerPanel from './DebuggerPanel'
import AnalysisPanel from './AnalysisPanel'
import SettingsPanel from './SettingsPanel'

const sidebarIcons: { id: SidebarSection; icon: typeof FileText; label: string }[] = [
  { id: 'files', icon: FileText, label: 'File Explorer' },
  { id: 'search', icon: Search, label: 'Search' },
  { id: 'compiler', icon: RefreshCw, label: 'Solidity Compiler' },
  { id: 'deploy', icon: Diamond, label: 'Deploy & Run Transactions' },
  { id: 'debugger', icon: Bug, label: 'Debugger' },
  { id: 'analysis', icon: BarChart3, label: 'Static Analysis' },
  { id: 'settings', icon: Settings, label: 'Settings' },
]

function SectionContent({ section }: { section: SidebarSection }) {
  switch (section) {
    case 'files': return <FileExplorer />
    case 'search': return <SearchPanel />
    case 'compiler': return <SolidityCompiler />
    case 'deploy': return <DeployPanel />
    case 'debugger': return <DebuggerPanel />
    case 'analysis': return <AnalysisPanel />
    case 'settings': return <SettingsPanel />
  }
}

export default function Sidebar() {
  const { activePanel, setActivePanel, showLeftPanel } = useIDEStore()

  if (!showLeftPanel) return null

  const handleToggle = (id: SidebarSection) => {
    setActivePanel(activePanel === id ? null : id)
  }

  return (
    <div className="flex h-full flex-shrink-0">
      {/* Icon strip */}
      <div className="w-12 bg-[#2D2D2D] border-r border-[#3C3C3C] flex flex-col items-center pt-1 gap-0.5 flex-shrink-0">
        {sidebarIcons.map((item) => {
          const Icon = item.icon
          const isActive = activePanel === item.id
          return (
            <button
              key={item.id}
              onClick={() => handleToggle(item.id)}
              title={item.label}
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-150 ${
                isActive
                  ? 'bg-[#007ACC]/20 text-[#007ACC]'
                  : 'text-white/50 hover:text-white/80 hover:bg-white/5'
              }`}
            >
              <Icon size={19} />
            </button>
          )
        })}
      </div>

      {/* Expandable panel */}
      {activePanel && (
        <div className="w-72 lg:w-80 bg-[#252525] border-r border-[#3C3C3C] flex flex-col overflow-hidden">
          {/* Panel header */}
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#3C3C3C]/60 flex-shrink-0">
            <div className="flex items-center gap-2">
              {(() => {
                const item = sidebarIcons.find(i => i.id === activePanel)
                if (!item) return null
                const Icon = item.icon
                return <Icon size={15} className="text-[#007ACC]" />
              })()}
              <span className="text-xs font-semibold text-white">{sidebarIcons.find(i => i.id === activePanel)?.label}</span>
            </div>
            <button
              onClick={() => setActivePanel(null)}
              className="text-white/40 hover:text-white text-lg leading-none transition-colors"
            >
              &times;
            </button>
          </div>

          {/* Panel content */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <SectionContent section={activePanel} />
          </div>
        </div>
      )}
    </div>
  )
}