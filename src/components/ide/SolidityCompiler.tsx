'use client'

import { useIDEStore } from '@/store/ide-store'

export default function SolidityCompiler() {
  const {
    compilerVersion,
    compilerLanguage,
    autoCompile,
    enableOptimization,
    isCompiling,
    compiledContracts,
    compilationErrors,
    setAutoCompile,
    setEnableOptimization,
    files,
    activeFileId,
    addTerminalMessage,
    setCompiledContracts,
    setCompilationErrors,
    setCompiling,
  } = useIDEStore()

  const findFile = (id: string) => {
    const search = (items: typeof files): any => {
      for (const item of items) {
        if (item.id === id) return item
        if (item.children) {
          const found = search(item.children)
          if (found) return found
        }
      }
      return null
    }
    return search(files)
  }

  const activeFile = activeFileId ? findFile(activeFileId) : null

  const handleCompile = () => {
    if (!activeFile) return
    setCompiling(true)
    addTerminalMessage('info', `Compiling ${activeFile.name}...`)

    setTimeout(() => {
      const content = activeFile.content
      const contractRegex = /contract\s+(\w+)/g
      const matches = [...content.matchAll(contractRegex)]
      const contractNames = matches.map((m) => m[1])

      if (contractNames.length > 0) {
        const contracts = contractNames.map((name) => ({
          name,
          abi: [
            { type: 'constructor', inputs: [], stateMutability: 'nonpayable' },
            { type: 'function', name: 'retrieve', inputs: [], outputs: [{ name: '', type: 'uint256' }], stateMutability: 'view' },
            { type: 'function', name: 'store', inputs: [{ name: '_value', type: 'uint256' }], outputs: [], stateMutability: 'nonpayable' },
          ],
          bytecode: '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
          source: activeFile.name,
        }))
        setCompiledContracts(contracts)
        setCompilationErrors([])
        addTerminalMessage('success', `Successfully compiled ${contractNames.length} contract(s): ${contractNames.join(', ')}`)
      } else {
        setCompiledContracts([])
        setCompilationErrors([])
        addTerminalMessage('warning', `No contracts found in ${activeFile.name}`)
      }
      setCompiling(false)
    }, 800)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-[#444] flex-shrink-0">
        <h3 className="text-sm font-semibold text-white">Solidity Compiler</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
        {/* Compiler version */}
        <div>
          <label className="text-xs text-[#ABB2BF] mb-1 block">Compiler</label>
          <select
            value={compilerVersion}
            onChange={(e) => useIDEStore.getState().setCompilerVersion(e.target.value)}
            className="w-full bg-[#3C3C3C] text-white text-xs px-2.5 py-2 rounded border border-[#555] outline-none focus:border-[#007ACC]"
          >
            <option>0.8.21+commit.d9974bed</option>
            <option>0.8.20+commit.a1b79de6</option>
            <option>0.8.19+commit.a6734250</option>
            <option>0.8.18+commit.87f61d96</option>
            <option>0.8.17+commit.8df45f5f</option>
            <option>0.8.0+commit.c7dfd78e</option>
            <option>0.7.6+commit.7338295f</option>
            <option>0.6.12+commit.27d51765</option>
          </select>
        </div>

        {/* Language */}
        <div>
          <label className="text-xs text-[#ABB2BF] mb-1 block">Language</label>
          <select
            defaultValue="Solidity"
            className="w-full bg-[#3C3C3C] text-white text-xs px-2.5 py-2 rounded border border-[#555] outline-none focus:border-[#007ACC]"
          >
            <option>Solidity</option>
            <option>Vyper</option>
            <option>Yul</option>
          </select>
        </div>

        {/* EVM Version */}
        <div>
          <label className="text-xs text-[#ABB2BF] mb-1 block">EVM Version</label>
          <select defaultValue="cancun" className="w-full bg-[#3C3C3C] text-white text-xs px-2.5 py-2 rounded border border-[#555] outline-none focus:border-[#007ACC]">
            <option>cancun</option>
            <option>shanghai</option>
            <option>paris</option>
            <option>london</option>
            <option>berlin</option>
          </select>
        </div>

        {/* Checkboxes */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs text-[#ABB2BF] cursor-pointer">
            <input
              type="checkbox"
              checked={autoCompile}
              onChange={(e) => setAutoCompile(e.target.checked)}
              className="w-3.5 h-3.5 rounded accent-[#007ACC]"
            />
            Auto compile
          </label>
          <label className="flex items-center gap-2 text-xs text-[#ABB2BF] cursor-pointer">
            <input
              type="checkbox"
              checked={enableOptimization}
              onChange={(e) => setEnableOptimization(e.target.checked)}
              className="w-3.5 h-3.5 rounded accent-[#007ACC]"
            />
            Enable optimization
          </label>
        </div>

        {/* Compile button */}
        <button
          onClick={handleCompile}
          disabled={isCompiling}
          className="w-full bg-[#007ACC] text-white text-sm py-2 rounded hover:bg-[#005A9E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isCompiling ? 'Compiling...' : `Compile ${activeFile?.name || 'README.sol'}`}
        </button>

        {/* Compilation details */}
        {compiledContracts.length > 0 && (
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-semibold text-white">Compiled Contracts</h4>
            {compiledContracts.map((contract) => (
              <div key={contract.name} className="bg-[#3C3C3C]/50 rounded p-2.5 border border-[#555]/50">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-xs font-semibold text-white">{contract.name}</span>
                </div>
                <div className="text-[11px] text-[#ABB2BF] space-y-0.5">
                  <p>ABI: {contract.abi.length} entries</p>
                  <p>Bytecode: {contract.bytecode.slice(0, 20)}...</p>
                  <p>Source: {contract.source}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {compilationErrors.length > 0 && (
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-semibold text-red-400">Errors</h4>
            {compilationErrors.map((err, i) => (
              <div key={i} className="bg-red-500/10 border border-red-500/30 rounded p-2 text-xs text-red-300">
                {err}
              </div>
            ))}
          </div>
        )}

        {!activeFile && (
          <p className="text-xs text-[#657B83]">Select a Solidity file to compile</p>
        )}
      </div>
    </div>
  )
}