'use client'

import { useState } from 'react'

const debuggerTabs = ['Transactions', 'Call Stack', 'Gas Analysis', 'Errors']

export default function DebuggerPanel() {
  const [activeTab, setActiveTab] = useState('Gas Analysis')

  return (
    <div>
      {/* Tabs */}
      <div className="flex border-b border-[#444] px-3 overflow-x-auto custom-scrollbar-x">
        {debuggerTabs.map((tab) => (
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

      <div className="p-3 space-y-3 max-h-60 overflow-y-auto custom-scrollbar">
        {activeTab === 'Transactions' && (
          <div>
            <h4 className="text-[11px] font-semibold text-white mb-1">Transaction History</h4>
            <p className="text-[11px] text-[#657B83] text-center py-4">No transactions yet</p>
          </div>
        )}

        {activeTab === 'Call Stack' && (
          <div>
            <h4 className="text-[11px] font-semibold text-white mb-1">Function Call Stack</h4>
            <p className="text-[11px] text-[#657B83] text-center py-4">No active calls</p>
          </div>
        )}

        {activeTab === 'Gas Analysis' && (
          <div className="space-y-2">
            <h4 className="text-[11px] font-semibold text-white">Gas Usage Analytics</h4>
            {[
              { label: 'Total Gas Used', val: '0' },
              { label: 'Gas Limit', val: '3,000,000' },
              { label: 'Transactions', val: '0' },
              { label: 'Average Gas/tx', val: '0' },
            ].map((item) => (
              <div key={item.label} className="flex justify-between">
                <span className="text-[11px] text-[#ABB2BF]">{item.label}</span>
                <span className="text-[11px] text-white font-mono">{item.val}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Errors' && (
          <div>
            <h4 className="text-[11px] font-semibold text-white mb-1">Error Log</h4>
            <p className="text-[11px] text-[#657B83] text-center py-4">No errors logged</p>
          </div>
        )}
      </div>
    </div>
  )
}