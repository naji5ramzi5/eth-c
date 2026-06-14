'use client'

import { useIDEStore, type LeftPanel } from '@/store/ide-store'
import Header from '@/components/ide/Header'
import Sidebar from '@/components/ide/Sidebar'
import FileExplorer from '@/components/ide/FileExplorer'
import SearchPanel from '@/components/ide/SearchPanel'
import WalletPanel from '@/components/ide/WalletPanel'
import SettingsPanel from '@/components/ide/SettingsPanel'
import CodeEditor from '@/components/ide/CodeEditor'
import RightPanel from '@/components/ide/RightPanel'
import TerminalPanel from '@/components/ide/TerminalPanel'
import MobileNav from '@/components/ide/MobileNav'

function LeftPanelContent() {
  const { activeLeftPanel } = useIDEStore()
  switch (activeLeftPanel) {
    case 'files': return <FileExplorer />
    case 'search': return <SearchPanel />
    case 'wallets': return <WalletPanel />
    case 'settings': return <SettingsPanel />
    case 'debugger': return <div className="p-3 text-xs text-[#657B83]">Use the Debugger tab in the right panel</div>
    default: return <FileExplorer />
  }
}

export default function Home() {
  const {
    showLeftPanel,
    showRightPanel,
    showTerminal,
    mobileActiveView,
  } = useIDEStore()

  return (
    <div className="h-dvh flex flex-col bg-[#1E1E1E] overflow-hidden select-none">
      {/* Header */}
      <Header />

      {/* Main body */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Desktop: Sidebar + Left Panel */}
        <div className="hidden md:flex flex-shrink-0">
          <Sidebar />
          {showLeftPanel && (
            <div className="w-56 lg:w-64 bg-[#252525] border-r border-[#444] overflow-hidden flex flex-col">
              <LeftPanelContent />
            </div>
          )}
        </div>

        {/* Mobile: show based on active view */}
        <div className="md:hidden" style={{ display: mobileActiveView === 'files' ? 'block' : 'none' }}>
          <div className="w-full bg-[#252525] overflow-hidden flex flex-col h-full">
            <LeftPanelContent />
          </div>
        </div>

        {/* Center: Editor + Terminal */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden" style={{ display: mobileActiveView !== 'panel' ? 'flex' : 'none' }}>
          <div className="flex-1 overflow-hidden min-h-0">
            <CodeEditor />
          </div>
          <TerminalPanel />
        </div>

        {/* Mobile: Right panel */}
        <div className="md:hidden" style={{ display: mobileActiveView === 'panel' ? 'block' : 'none' }}>
          <div className="w-full h-full">
            <RightPanel />
          </div>
        </div>

        {/* Desktop: Right panel */}
        <div className="hidden md:block">
          <RightPanel />
        </div>
      </div>

      {/* Mobile nav */}
      <MobileNav />
    </div>
  )
}