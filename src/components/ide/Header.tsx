'use client'

import { useIDEStore } from '@/store/ide-store'
import {
  Menu,
  Bell,
  Plus,
  Home,
  WifiOff,
  ShieldCheck,
  X,
  PanelLeftClose,
  PanelRightClose,
  PanelBottomClose,
} from 'lucide-react'

export default function Header() {
  const {
    showLeftPanel,
    showRightPanel,
    showTerminal,
    toggleLeftPanel,
    toggleRightPanel,
    toggleTerminal,
  } = useIDEStore()

  return (
    <header className="h-14 bg-[#2D2D2D] border-b border-[#444] flex items-center px-2 gap-2 flex-shrink-0 select-none">
      {/* Mobile menu */}
      <button className="md:hidden p-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors">
        <Menu size={20} />
      </button>

      {/* Toggle panels - desktop */}
      <button
        onClick={toggleLeftPanel}
        className="hidden md:flex p-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors"
        title={showLeftPanel ? 'Hide File Explorer' : 'Show File Explorer'}
      >
        <PanelLeftClose size={20} />
      </button>

      {/* Notification */}
      <div className="relative">
        <button className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors">
          <Bell size={18} />
        </button>
        <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
          3
        </span>
      </div>

      {/* Add tab */}
      <button className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors">
        <Plus size={18} />
      </button>

      {/* URL bar */}
      <div className="flex-1 max-w-md mx-2 hidden sm:block">
        <div className="bg-[#444]/60 rounded px-3 py-1.5 text-sm text-white/70 truncate">
          code-compiler.pages.dev
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Status indicators */}
      <div className="hidden md:flex items-center gap-2">
        <div className="bg-[#444]/60 rounded px-2.5 py-1 flex items-center gap-1.5 text-xs text-white/80">
          <span className="w-2 h-2 rounded-full bg-red-400" />
          <span className="hidden lg:inline">Not connected</span>
        </div>
        <div className="bg-[#444]/60 rounded px-2.5 py-1 flex items-center gap-1.5 text-xs text-white/80">
          <ShieldCheck size={12} className="text-green-400" />
          <span className="hidden lg:inline">SECURE</span>
        </div>
      </div>

      {/* Toggle right panel */}
      <button
        onClick={toggleRightPanel}
        className="hidden md:flex p-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors"
        title={showRightPanel ? 'Hide Panel' : 'Show Panel'}
      >
        <PanelRightClose size={20} />
      </button>

      {/* Toggle terminal */}
      <button
        onClick={toggleTerminal}
        className="hidden md:flex p-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors"
        title={showTerminal ? 'Hide Terminal' : 'Show Terminal'}
      >
        <PanelBottomClose size={20} />
      </button>

      {/* Home */}
      <button className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors">
        <Home size={18} />
      </button>
    </header>
  )
}