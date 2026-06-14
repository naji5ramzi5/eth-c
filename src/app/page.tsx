'use client'

import { useIDEStore } from '@/store/ide-store'
import Header from '@/components/ide/Header'
import Sidebar from '@/components/ide/Sidebar'
import CodeEditor from '@/components/ide/CodeEditor'
import TerminalPanel from '@/components/ide/TerminalPanel'
import MobileNav from '@/components/ide/MobileNav'

export default function Home() {
  const {
    showLeftPanel,
    showTerminal,
    mobileActiveView,
  } = useIDEStore()

  return (
    <div className="h-dvh flex flex-col bg-[#1E1E1E] overflow-hidden select-none">
      {/* Header */}
      <Header />

      {/* Main body */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Desktop: Sidebar */}
        <div className="hidden md:block flex-shrink-0">
          {showLeftPanel && <Sidebar />}
        </div>

        {/* Mobile: show sidebar or editor */}
        <div className="md:hidden" style={{ display: mobileActiveView === 'sidebar' ? 'block' : 'none' }}>
          <div className="w-full h-full"><Sidebar /></div>
        </div>

        {/* Center: Editor */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden" style={{ display: mobileActiveView !== 'terminal' ? 'flex' : 'none' }}>
          <div className="flex-1 overflow-hidden min-h-0">
            <CodeEditor />
          </div>
          <TerminalPanel />
        </div>

        {/* Mobile: Terminal only */}
        <div className="md:hidden" style={{ display: mobileActiveView === 'terminal' ? 'flex' : 'none' }}>
          <div className="w-full h-full flex flex-col">
            <TerminalPanel />
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      <MobileNav />
    </div>
  )
}