'use client'

import { useIDEStore, type RightPanelTab } from '@/store/ide-store'
import { FileText, Rocket, Bug, BarChart3, Settings } from 'lucide-react'
import SolidityCompiler from './SolidityCompiler'
import DeployPanel from './DeployPanel'
import DebuggerPanel from './DebuggerPanel'
import AnalysisPanel from './AnalysisPanel'
import SettingsPanel from './SettingsPanel'

const tabs: { id: RightPanelTab; label: string; icon: typeof FileText; shortLabel: string }[] = [
  { id: 'compiler', label: 'Solidity Compiler', icon: FileText, shortLabel: 'Compile' },
  { id: 'deploy', label: 'Deploy & Run', icon: Rocket, shortLabel: 'Deploy' },
  { id: 'debugger', label: 'Debugger', icon: Bug, shortLabel: 'Debug' },
  { id: 'analysis', label: 'Analysis', icon: BarChart3, shortLabel: 'Analyze' },
  { id: 'settings', label: 'Settings', icon: Settings, shortLabel: 'Settings' },
]

export default function RightPanel() {
  const { activeRightPanel, setActiveRightPanel, showRightPanel } = useIDEStore()

  if (!showRightPanel) return null

  return (
    <div className="w-full md:w-80 lg:w-96 bg-[#2D2D2D] border-l border-[#444] flex flex-col flex-shrink-0">
      {/* Vertical tabs on desktop */}
      <div className="hidden md:flex border-b border-[#444] overflow-x-auto custom-scrollbar-x">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeRightPanel === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveRightPanel(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-[11px] whitespace-nowrap transition-colors border-b-2 ${
                isActive
                  ? 'text-white border-[#007ACC]'
                  : 'text-[#ABB2BF] hover:text-white border-transparent'
              }`}
            >
              <Icon size={13} />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Horizontal tabs on mobile */}
      <div className="flex md:hidden border-b border-[#444] overflow-x-auto custom-scrollbar-x">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeRightPanel === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveRightPanel(tab.id)}
              className={`flex items-center justify-center gap-1 flex-1 px-2 py-2.5 text-[10px] whitespace-nowrap transition-colors border-b-2 ${
                isActive
                  ? 'text-white border-[#007ACC]'
                  : 'text-[#ABB2BF] hover:text-white border-transparent'
              }`}
            >
              <Icon size={14} />
              <span className="hidden sm:inline">{tab.shortLabel}</span>
            </button>
          )
        })}
      </div>

      {/* Panel content */}
      <div className="flex-1 overflow-hidden">
        {activeRightPanel === 'compiler' && <SolidityCompiler />}
        {activeRightPanel === 'deploy' && <DeployPanel />}
        {activeRightPanel === 'debugger' && <DebuggerPanel />}
        {activeRightPanel === 'analysis' && <AnalysisPanel />}
        {activeRightPanel === 'settings' && <SettingsPanel />}
      </div>
    </div>
  )
}