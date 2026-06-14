'use client'

import { useState } from 'react'

const debuggerTabs = ['Transactions', 'Call Stack', 'Gas Analysis', 'Errors']

export default function DebuggerPanel() {
  const [activeTab, setActiveTab] = useState('Gas Analysis')

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-[#444] flex-shrink-0">
        <h3 className="text-sm font-semibold text-white">Debugger</h3>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#444] flex-shrink-0 overflow-x-auto">
        {debuggerTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-2 text-xs whitespace-nowrap transition-colors ${
              activeTab === tab
                ? 'text-white border-b-2 border-[#007ACC]'
                : 'text-[#ABB2BF] hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4 custom-scrollbar">
        {activeTab === 'Transactions' && (
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white">Transaction History</h4>
            <div className="text-center py-8">
              <div className="text-[#657B83] text-xs">No transactions yet</div>
              <div className="text-[#657B83] text-[11px] mt-1">Deploy and interact with contracts to see transactions</div>
            </div>
          </div>
        )}

        {activeTab === 'Call Stack' && (
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white">Function Call Stack</h4>
            <div className="text-center py-8">
              <div className="text-[#657B83] text-xs">No active calls</div>
              <div className="text-[#657B83] text-[11px] mt-1">Start a transaction to see the call stack</div>
            </div>
          </div>
        )}

        {activeTab === 'Gas Analysis' && (
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-white">Gas Usage Analytics</h4>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#ABB2BF]">Total Gas Used</span>
                <span className="text-xs text-white font-mono">0</span>
              </div>
              <div className="w-full bg-[#3C3C3C] rounded-full h-2">
                <div className="bg-[#007ACC] h-2 rounded-full" style={{ width: '0%' }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#ABB2BF]">Gas Limit</span>
                <span className="text-xs text-white font-mono">3,000,000</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#ABB2BF]">Transactions</span>
                <span className="text-xs text-white font-mono">0</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#ABB2BF]">Average Gas/tx</span>
                <span className="text-xs text-white font-mono">0</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#ABB2BF]">Highest Gas/tx</span>
                <span className="text-xs text-white font-mono">0</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#ABB2BF]">Lowest Gas/tx</span>
                <span className="text-xs text-white font-mono">0</span>
              </div>
            </div>

            {/* Gas distribution bars */}
            <div className="pt-2 border-t border-[#444]">
              <h5 className="text-xs text-[#ABB2BF] mb-2">Gas Distribution</h5>
              <div className="space-y-1.5">
                {[
                  { label: 'Contract Creation', pct: 0, color: 'bg-blue-500' },
                  { label: 'External Calls', pct: 0, color: 'bg-green-500' },
                  { label: 'Internal Calls', pct: 0, color: 'bg-yellow-500' },
                  { label: 'Storage', pct: 0, color: 'bg-purple-500' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-0.5">
                      <span className="text-[11px] text-[#ABB2BF]">{item.label}</span>
                      <span className="text-[11px] text-[#657B83]">{item.pct}%</span>
                    </div>
                    <div className="w-full bg-[#3C3C3C] rounded-full h-1.5">
                      <div className={`${item.color} h-1.5 rounded-full transition-all duration-500`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Errors' && (
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white">Error Log</h4>
            <div className="text-center py-8">
              <div className="text-[#657B83] text-xs">No errors logged</div>
              <div className="text-[#657B83] text-[11px] mt-1">Errors will appear here during execution</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}