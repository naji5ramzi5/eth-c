'use client'

import { useState } from 'react'
import { useIDEStore, type DeployedContract } from '@/store/ide-store'
import { ChevronDown, ChevronRight, Play, Send, Copy, Check } from 'lucide-react'

export default function DeployPanel() {
  const {
    environment,
    selectedAccount,
    accounts,
    gasLimit,
    value,
    compiledContracts,
    deployedContracts,
    setEnvironment,
    setSelectedAccount,
    setGasLimit,
    setValue,
    addDeployedContract,
    addTerminalMessage,
  } = useIDEStore()

  const [contractAddress, setContractAddress] = useState('')
  const [expandedContracts, setExpandedContracts] = useState<Set<string>>(new Set())
  const [inputValues, setInputValues] = useState<Record<string, string>>({})
  const [copiedAddr, setCopiedAddr] = useState<string | null>(null)

  const handleDeploy = () => {
    if (compiledContracts.length === 0) return

    const contract = compiledContracts[0]
    const address = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')

    const deployed: DeployedContract = {
      address,
      name: contract.name,
      abi: contract.abi,
      functions: contract.abi
        .filter((e: any) => e.type === 'function')
        .map((f: any) => ({
          name: f.name,
          type: f.stateMutability === 'view' || f.stateMutability === 'pure' ? (f.stateMutability as 'view' | 'pure') : (f.stateMutability === 'payable' ? 'payable' : 'nonpayable'),
          inputs: f.inputs || [],
          outputs: f.outputs || [],
        })),
    }

    addDeployedContract(deployed)
    setExpandedContracts(new Set([address]))
    addTerminalMessage('success', `Deployed ${contract.name} at ${address}`)
  }

  const handleFunctionCall = (contractAddress: string, funcName: string) => {
    const inputs = inputValues[`${contractAddress}-${funcName}`] || ''
    addTerminalMessage('info', `Calling ${funcName}(${inputs}) on ${contractAddress.slice(0, 10)}...`)
    setTimeout(() => {
      addTerminalMessage('success', `Transaction completed: ${funcName}() → result`)
    }, 500)
  }

  const toggleContract = (addr: string) => {
    const next = new Set(expandedContracts)
    if (next.has(addr)) next.delete(addr)
    else next.add(addr)
    setExpandedContracts(next)
  }

  const copyAddress = (addr: string) => {
    navigator.clipboard.writeText(addr)
    setCopiedAddr(addr)
    setTimeout(() => setCopiedAddr(null), 2000)
  }

  const environments = [
    'Remix VM (Cancun)',
    'Remix VM (Shanghai)',
    'Remix VM (Paris)',
    'Goerli Testnet',
    'Sepolia Testnet',
    'Mainnet (Infura)',
    'Mainnet (Alchemy)',
    'Custom Provider',
  ]

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-[#444] flex-shrink-0">
        <h3 className="text-sm font-semibold text-white">Deploy & Run Transactions</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
        {/* Environment */}
        <div>
          <label className="text-xs text-[#ABB2BF] mb-1 block">Environment</label>
          <select
            value={environment}
            onChange={(e) => setEnvironment(e.target.value)}
            className="w-full bg-[#3C3C3C] text-white text-xs px-2.5 py-2 rounded border border-[#555] outline-none focus:border-[#007ACC]"
          >
            {environments.map((env) => (
              <option key={env}>{env}</option>
            ))}
          </select>
        </div>

        {/* Account */}
        <div>
          <label className="text-xs text-[#ABB2BF] mb-1 block">Account</label>
          <select
            value={selectedAccount}
            onChange={(e) => setSelectedAccount(e.target.value)}
            className="w-full bg-[#3C3C3C] text-white text-xs px-2.5 py-2 rounded border border-[#555] outline-none focus:border-[#007ACC] font-mono"
          >
            {accounts.map((acc, i) => (
              <option key={acc} value={acc}>
                {acc} ({(100 - i * 5).toFixed(1)} ETH)
              </option>
            ))}
          </select>
        </div>

        {/* Gas Limit */}
        <div>
          <label className="text-xs text-[#ABB2BF] mb-1 block">Gas Limit</label>
          <input
            type="text"
            value={gasLimit}
            onChange={(e) => setGasLimit(e.target.value)}
            className="w-full bg-[#3C3C3C] text-white text-xs px-2.5 py-2 rounded border border-[#555] outline-none focus:border-[#007ACC] font-mono"
          />
        </div>

        {/* Value */}
        <div>
          <label className="text-xs text-[#ABB2BF] mb-1 block">Value</label>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full bg-[#3C3C3C] text-white text-xs px-2.5 py-2 rounded border border-[#555] outline-none focus:border-[#007ACC] font-mono"
          />
        </div>

        {/* Contract selector */}
        <div>
          <label className="text-xs text-[#ABB2BF] mb-1 block">Contract</label>
          <select
            className="w-full bg-[#3C3C3C] text-white text-xs px-2.5 py-2 rounded border border-[#555] outline-none focus:border-[#007ACC]"
          >
            {compiledContracts.length > 0 ? (
              compiledContracts.map((c) => (
                <option key={c.name}>{c.name} - {c.source}</option>
              ))
            ) : (
              <option>No compiled contracts</option>
            )}
          </select>
        </div>

        {/* Deploy button */}
        <button
          onClick={handleDeploy}
          disabled={compiledContracts.length === 0}
          className="w-full bg-[#007ACC] text-white text-sm py-2 rounded hover:bg-[#005A9E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Play size={14} />
          Deploy
        </button>

        {compiledContracts.length === 0 && (
          <p className="text-xs text-[#657B83]">Compile contract first</p>
        )}

        {/* At Address */}
        <div>
          <label className="text-xs text-[#ABB2BF] mb-1 block">Contract Address</label>
          <div className="flex gap-1.5">
            <input
              type="text"
              value={contractAddress}
              onChange={(e) => setContractAddress(e.target.value)}
              placeholder="0x..."
              className="flex-1 bg-[#3C3C3C] text-white text-xs px-2.5 py-2 rounded border border-[#555] outline-none focus:border-[#007ACC] font-mono placeholder:text-[#657B83]"
            />
            <button className="px-3 py-2 bg-[#3C3C3C] text-white/70 text-xs rounded border border-[#555] hover:border-[#007ACC] hover:text-white transition-colors">
              At Address
            </button>
          </div>
        </div>

        {/* Deployed Contracts */}
        {deployedContracts.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-[#444]">
            <h4 className="text-xs font-semibold text-white">Deployed Contracts</h4>
            {deployedContracts.map((dc) => (
              <div key={dc.address} className="bg-[#3C3C3C]/50 rounded border border-[#555]/50 overflow-hidden">
                <div
                  className="flex items-center justify-between px-2.5 py-2 cursor-pointer hover:bg-white/5"
                  onClick={() => toggleContract(dc.address)}
                >
                  <div className="flex items-center gap-2">
                    {expandedContracts.has(dc.address) ? (
                      <ChevronDown size={14} className="text-white/60" />
                    ) : (
                      <ChevronRight size={14} className="text-white/60" />
                    )}
                    <span className="text-xs font-medium text-white">{dc.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-[#657B83] font-mono max-w-[100px] truncate hidden sm:block">
                      {dc.address}
                    </span>
                    <button
                      onClick={(e) => { e.stopPropagation(); copyAddress(dc.address) }}
                      className="p-1 text-white/40 hover:text-white rounded"
                      title="Copy address"
                    >
                      {copiedAddr === dc.address ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                    </button>
                  </div>
                </div>

                {expandedContracts.has(dc.address) && (
                  <div className="border-t border-[#444]/50 p-2 space-y-2">
                    <div className="text-[10px] text-[#657B83] font-mono break-all px-1">
                      {dc.address}
                    </div>
                    {dc.functions.map((func) => (
                      <div
                        key={func.name}
                        className="bg-[#1E1E1E] rounded p-2 border border-[#444]/30"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-white font-mono">{func.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                            func.type === 'view' || func.type === 'pure'
                              ? 'bg-blue-500/20 text-blue-300'
                              : func.type === 'payable'
                              ? 'bg-yellow-500/20 text-yellow-300'
                              : 'bg-purple-500/20 text-purple-300'
                          }`}>
                            {func.type}
                          </span>
                        </div>
                        {func.inputs.length > 0 && (
                          <div className="space-y-1 mb-1.5">
                            {func.inputs.map((inp, i) => (
                              <div key={i} className="flex items-center gap-1.5">
                                <span className="text-[10px] text-[#657B83] font-mono w-16 truncate">{inp.type}</span>
                                <input
                                  type="text"
                                  placeholder={inp.name}
                                  value={inputValues[`${dc.address}-${func.name}`] || ''}
                                  onChange={(e) =>
                                    setInputValues((prev) => ({
                                      ...prev,
                                      [`${dc.address}-${func.name}`]: e.target.value,
                                    }))
                                  }
                                  className="flex-1 bg-[#3C3C3C] text-white text-[11px] px-2 py-1 rounded border border-[#555] outline-none focus:border-[#007ACC] font-mono placeholder:text-[#657B83]"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                        <button
                          onClick={() => handleFunctionCall(dc.address, func.name)}
                          className={`w-full text-xs py-1.5 rounded flex items-center justify-center gap-1.5 transition-colors ${
                            func.type === 'view' || func.type === 'pure'
                              ? 'bg-blue-600/30 text-blue-300 hover:bg-blue-600/50'
                              : 'bg-[#007ACC] text-white hover:bg-[#005A9E]'
                          }`}
                        >
                          <Send size={11} />
                          {func.type === 'view' || func.type === 'pure' ? 'Call' : 'Transact'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}