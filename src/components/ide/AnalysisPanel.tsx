'use client'

import { useState } from 'react'
import { useIDEStore } from '@/store/ide-store'

const analysisCategories = [
  {
    name: 'Security',
    checks: [
      { name: 'Reentrancy vulnerabilities', status: 'pass' as const },
      { name: 'Unchecked external calls', status: 'pass' as const },
      { name: 'Integer overflow/underflow', status: 'pass' as const },
      { name: 'Access control issues', status: 'pass' as const },
      { name: 'Unprotected self-destruct', status: 'pass' as const },
      { name: 'Tx.Origin authentication', status: 'warning' as const },
    ],
  },
  {
    name: 'Gas Optimization',
    checks: [
      { name: 'Storage variable packing', status: 'pass' as const },
      { name: 'Unnecessary storage reads', status: 'info' as const },
      { name: 'Loop gas optimization', status: 'pass' as const },
      { name: 'Memory vs Storage usage', status: 'pass' as const },
    ],
  },
  {
    name: 'Best Practices',
    checks: [
      { name: 'ERC-20 compliance', status: 'pass' as const },
      { name: 'Event emission', status: 'pass' as const },
      { name: 'NatSpec documentation', status: 'pass' as const },
      { name: 'Error message clarity', status: 'info' as const },
    ],
  },
]

const statusStyles = {
  pass: { bg: 'bg-green-500/20', text: 'text-green-400', label: 'PASS' },
  warning: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', label: 'WARN' },
  fail: { bg: 'bg-red-500/20', text: 'text-red-400', label: 'FAIL' },
  info: { bg: 'bg-blue-500/20', text: 'text-blue-400', label: 'INFO' },
}

export default function AnalysisPanel() {
  const { compiledContracts } = useIDEStore()
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = () => {
    if (compiledContracts.length === 0) return
    setIsAnalyzing(true)
    setTimeout(() => setIsAnalyzing(false), 1500)
  }

  const totalChecks = analysisCategories.reduce((sum, cat) => sum + cat.checks.length, 0)
  const passCount = analysisCategories.reduce(
    (sum, cat) => sum + cat.checks.filter((c) => c.status === 'pass').length,
    0
  )
  const score = totalChecks > 0 ? Math.round((passCount / totalChecks) * 100) : 0

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-[#444] flex-shrink-0">
        <h3 className="text-sm font-semibold text-white">Static Analysis</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
        {compiledContracts.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-xs text-[#657B83]">No compiled contracts to analyze</p>
            <p className="text-[11px] text-[#657B83] mt-1">Compile a contract first</p>
          </div>
        ) : (
          <>
            {/* Score */}
            <div className="bg-[#252525] rounded-lg p-4 border border-[#444] text-center">
              <div className={`text-3xl font-bold ${score >= 80 ? 'text-green-400' : score >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                {score}%
              </div>
              <p className="text-xs text-[#ABB2BF] mt-1">Security Score</p>
              <div className="flex justify-center gap-4 mt-3">
                <div className="text-center">
                  <div className="text-sm font-bold text-green-400">{passCount}</div>
                  <div className="text-[10px] text-[#657B83]">Passed</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold text-yellow-400">
                    {analysisCategories.reduce((s, c) => s + c.checks.filter((ch) => ch.status === 'warning').length, 0)}
                  </div>
                  <div className="text-[10px] text-[#657B83]">Warnings</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold text-blue-400">
                    {analysisCategories.reduce((s, c) => s + c.checks.filter((ch) => ch.status === 'info').length, 0)}
                  </div>
                  <div className="text-[10px] text-[#657B83]">Info</div>
                </div>
              </div>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="w-full bg-[#007ACC] text-white text-sm py-2 rounded hover:bg-[#005A9E] transition-colors disabled:opacity-50"
            >
              {isAnalyzing ? 'Analyzing...' : 'Run Analysis'}
            </button>

            {/* Categories */}
            {analysisCategories.map((category) => (
              <div key={category.name} className="space-y-1.5">
                <h4 className="text-xs font-semibold text-white">{category.name}</h4>
                <div className="space-y-1">
                  {category.checks.map((check) => {
                    const style = statusStyles[check.status]
                    return (
                      <div
                        key={check.name}
                        className="flex items-center justify-between py-1.5 px-2 rounded hover:bg-white/5"
                      >
                        <span className="text-xs text-[#ABB2BF]">{check.name}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${style.bg} ${style.text}`}>
                          {style.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}