'use client'

import { useState } from 'react'
import { useIDEStore } from '@/store/ide-store'

const settingTabs = ['Appearance', 'Editor', 'Compiler', 'Network']

export default function SettingsPanel() {
  const {
    colorTheme,
    terminalFontSize,
    fontSize,
    showLineNumbers,
    wordWrap,
    autoCompletion,
    setColorTheme,
    setTerminalFontSize,
    setFontSize,
    setShowLineNumbers,
    setWordWrap,
    setAutoCompletion,
  } = useIDEStore()

  const [activeTab, setActiveTab] = useState('Appearance')

  return (
    <div>
      <div className="flex border-b border-[#444] px-3 overflow-x-auto custom-scrollbar-x">
        {settingTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-2.5 py-1.5 text-[11px] whitespace-nowrap transition-colors ${
              activeTab === tab ? 'text-white border-b-2 border-[#007ACC]' : 'text-[#ABB2BF] hover:text-white border-b-2 border-transparent'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-3 space-y-2.5 max-h-60 overflow-y-auto custom-scrollbar">
        {activeTab === 'Appearance' && (
          <>
            <div>
              <label className="text-[11px] text-[#ABB2BF] mb-1 block">Color Theme</label>
              <select value={colorTheme} onChange={(e) => setColorTheme(e.target.value)} className="w-full bg-[#3C3C3C] text-white text-xs px-2 py-1.5 rounded border border-[#555] outline-none focus:border-[#007ACC]">
                <option>Dark Theme</option>
                <option>Light Theme</option>
                <option>Monokai</option>
                <option>Dracula</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] text-[#ABB2BF] mb-1 block">Terminal Font Size: {terminalFontSize}px</label>
              <input type="range" min={10} max={20} value={terminalFontSize} onChange={(e) => setTerminalFontSize(Number(e.target.value))} className="w-full accent-[#007ACC]" />
            </div>
            <div>
              <label className="text-[11px] text-[#ABB2BF] mb-1 block">Code Editor Font Size: {fontSize}px</label>
              <input type="range" min={10} max={24} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-[#007ACC]" />
            </div>
          </>
        )}

        {activeTab === 'Editor' && (
          <>
            <label className="flex items-center gap-2 text-[11px] text-[#ABB2BF] cursor-pointer">
              <input type="checkbox" checked={showLineNumbers} onChange={(e) => setShowLineNumbers(e.target.checked)} className="w-3.5 h-3.5 rounded accent-[#007ACC]" />
              Show line numbers
            </label>
            <label className="flex items-center gap-2 text-[11px] text-[#ABB2BF] cursor-pointer">
              <input type="checkbox" checked={wordWrap} onChange={(e) => setWordWrap(e.target.checked)} className="w-3.5 h-3.5 rounded accent-[#007ACC]" />
              Word wrap
            </label>
            <label className="flex items-center gap-2 text-[11px] text-[#ABB2BF] cursor-pointer">
              <input type="checkbox" checked={autoCompletion} onChange={(e) => setAutoCompletion(e.target.checked)} className="w-3.5 h-3.5 rounded accent-[#007ACC]" />
              Auto-completion
            </label>
          </>
        )}

        {activeTab === 'Compiler' && (
          <>
            <div>
              <label className="text-[11px] text-[#ABB2BF] mb-1 block">Default Version</label>
              <select defaultValue="0.8.21 (Latest)" className="w-full bg-[#3C3C3C] text-white text-xs px-2 py-1.5 rounded border border-[#555] outline-none focus:border-[#007ACC]">
                <option>0.8.21 (Latest)</option>
                <option>0.8.20</option>
                <option>0.7.6</option>
              </select>
            </div>
            <label className="flex items-center gap-2 text-[11px] text-[#ABB2BF] cursor-pointer">
              <input type="checkbox" defaultChecked className="w-3.5 h-3.5 rounded accent-[#007ACC]" />
              Auto-save before compile
            </label>
            <label className="flex items-center gap-2 text-[11px] text-[#ABB2BF] cursor-pointer">
              <input type="checkbox" defaultChecked className="w-3.5 h-3.5 rounded accent-[#007ACC]" />
              Enable optimization by default
            </label>
          </>
        )}

        {activeTab === 'Network' && (
          <>
            <div>
              <label className="text-[11px] text-[#ABB2BF] mb-1 block">Default Network</label>
              <select defaultValue="Remix VM (Cancun)" className="w-full bg-[#3C3C3C] text-white text-xs px-2 py-1.5 rounded border border-[#555] outline-none focus:border-[#007ACC]">
                <option>Remix VM (Cancun)</option>
                <option>Goerli Testnet</option>
                <option>Sepolia Testnet</option>
                <option>Mainnet</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] text-[#ABB2BF] mb-1 block">Custom RPC URL</label>
              <input type="text" placeholder="https://..." className="w-full bg-[#3C3C3C] text-white text-xs px-2 py-1.5 rounded border border-[#555] outline-none focus:border-[#007ACC] font-mono placeholder:text-[#657B83]" />
            </div>
          </>
        )}
      </div>
    </div>
  )
}