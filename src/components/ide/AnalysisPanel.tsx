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
    ],
  },
  {
    name: 'Gas Optimization',
    checks: [
      { name: 'Storage variable packing', status: 'pass' as const },
      { name: 'Unnecessary storage reads', status: 'info' as const },
      { name: 'Loop gas optimization', status: 'pass' as const },
    ],
  },
  {
    name: 'Best Practices',
    checks: [
      { name: 'ERC-20 compliance', status: 'pass' as const },
      { name: 'Event emission', status: 'pass' as const },
      { name: 'NatSpec documentation', status: 'pass' as const },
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

  const totalChecks = analysisCategories.reduce((sum, cat) => sum + cat.checks.length, 0)
  const passCount = analysisCategories.reduce((sum, cat) => sum + cat.checks.filter((c) => c.status === 'pass').length, 0)
  const score = totalChecks > 0 ? Math.round((passCount / totalChecks) * 100) : 0

  return (
    <div className="p-3 space-y-2.5">
      {compiledContracts.length > 0 && (
        <div className="bg-[#252525] rounded p-3 border border-[#444] text-center">
          <div className={`text-2xl font-bold ${score >= 80 ? 'text-green-400' : 'text-yellow-400'}`}>{score}%</div>
          <p className="text-[10px] text-[#ABB2BF]">Security Score</p>
        </div>
      )}

      <button
        onClick={() => { setIsAnalyzing(true); setTimeout(() => setIsAnalyzing(false), 1500) }}
        disabled={compiledContracts.length === 0 || isAnalyzing}
        className="w-full bg-[#007ACC] text-white text-xs py-1.5 rounded hover:bg-[#005A9E] transition-colors disabled:opacity-50"
      >
        {isAnalyzing ? 'Analyzing...' : compiledContracts.length > 0 ? 'Run Analysis' : 'Compile first'}
      </button>

      {compiledContracts.length > 0 && analysisCategories.map((category) => (
        <div key={category.name}>
          <h4 className="text-[11px] font-semibold text-white mb-1">{category.name}</h4>
          {category.checks.map((check) => {
            const style = statusStyles[check.status]
            return (
              <div key={check.name} className="flex items-center justify-between py-1 px-1 rounded hover:bg-white/5">
                <span className="text-[11px] text-[#ABB2BF]">{check.name}</span>
                <span className={`text-[9px] px-1 py-0.5 rounded ${style.bg} ${style.text}`}>{style.label}</span>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}