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
  ChevronDown,
  ChevronRight,
} from 'lucide-react'
import FileExplorer from './FileExplorer'
import SearchPanel from './SearchPanel'
import SolidityCompiler from './SolidityCompiler'
import DeployPanel from './DeployPanel'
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
  const { expandedSections, toggleSection, showLeftPanel } = useIDEStore()

  if (!showLeftPanel) return null

  return (
    <aside className="w-full md:w-72 lg:w-80 bg-[#252525] border-r border-[#444] flex flex-col flex-shrink-0 overflow-hidden">
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {sidebarIcons.map((item) => {
          const Icon = item.icon
          const isExpanded = expandedSections.includes(item.id)
          return (
            <div key={item.id} className="border-b border-[#3C3C3C]/50">
              <button
                onClick={() => toggleSection(item.id)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 text-left hover:bg-white/5 transition-colors group"
              >
                {isExpanded ? (
                  <ChevronDown size={14} className="text-white/50 flex-shrink-0" />
                ) : (
                  <ChevronRight size={14} className="text-white/50 flex-shrink-0" />
                )}
                <Icon
                  size={15}
                  className={`flex-shrink-0 ${isExpanded ? 'text-[#007ACC]' : 'text-white/60 group-hover:text-white/80'}`}
                />
                <span className={`text-xs font-medium flex-1 ${isExpanded ? 'text-white' : 'text-[#ABB2BF] group-hover:text-white'}`}>
                  {item.label}
                </span>
              </button>

              {isExpanded && (
                <div className="border-t border-[#3C3C3C]/30">
                  <SectionContent section={item.id} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </aside>
  )
}