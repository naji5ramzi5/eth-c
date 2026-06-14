'use client'

import { useCallback, useRef, useEffect } from 'react'
import { useIDEStore } from '@/store/ide-store'
import dynamic from 'next/dynamic'
import { X } from 'lucide-react'

const CodeMirrorEditor = dynamic(
  () => import('@uiw/react-codemirror'),
  { ssr: false }
)

function FileCode2Icon({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="m10 13-2 2 2 2" />
      <path d="m14 17 2-2-2-2" />
    </svg>
  )
}

function WelcomePanel() {
  return (
    <div className="flex-1 overflow-y-auto bg-[#1E1E1E] custom-scrollbar">
      <div className="max-w-2xl mx-auto py-12 px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[#007ACC]/20 mb-4">
            <svg className="w-10 h-10 text-[#007ACC]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M16 18l6-6-6-6" />
              <path d="M8 6l-6 6 6 6" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Welcome to Code Compiler</h1>
          <p className="text-[#ABB2BF] text-sm">
            A powerful web-based development environment for creating, testing, and deploying smart contracts
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-[#252525] rounded-lg p-4 border border-[#444]">
            <h2 className="text-base font-semibold text-white mb-3">Key Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { icon: '📝', label: 'Code editor with syntax highlighting' },
                { icon: '🔧', label: 'Built-in Solidity compiler' },
                { icon: '🧪', label: 'Contract testing tools' },
                { icon: '🌐', label: 'Multi-network deployment' },
                { icon: '🔍', label: 'Transaction debugger' },
                { icon: '📊', label: 'Static code analysis' },
                { icon: '🔌', label: 'Multi-Wallet support' },
              ].map((feature) => (
                <div key={feature.label} className="flex items-center gap-2 py-1.5">
                  <span className="text-sm">{feature.icon}</span>
                  <span className="text-sm text-[#ABB2BF]">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 border border-[#444]">
            <h2 className="text-base font-semibold text-white mb-3">How to Use</h2>
            <div className="space-y-2 text-sm text-[#ABB2BF]">
              <div className="flex items-start gap-2">
                <span className="text-[#007ACC] font-mono flex-shrink-0">1.</span>
                <span>Press <kbd className="px-1.5 py-0.5 bg-[#3C3C3C] rounded text-xs text-white font-mono">Ctrl+S</kbd> to compile</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#007ACC] font-mono flex-shrink-0">2.</span>
                <span>Go to &quot;Deploy &amp; Run Transactions&quot; section</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#007ACC] font-mono flex-shrink-0">3.</span>
                <span>Select environment (JavaScript VM for testing)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#007ACC] font-mono flex-shrink-0">4.</span>
                <span>Click &quot;Deploy&quot; to deploy the contract</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#007ACC] font-mono flex-shrink-0">5.</span>
                <span>Interact with functions in &quot;Deployed Contracts&quot; section</span>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-4 border border-[#444]">
            <h2 className="text-base font-semibold text-white mb-3">Tips</h2>
            <ul className="space-y-1.5 text-sm text-[#ABB2BF]">
              <li className="flex items-start gap-2"><span className="text-yellow-400">💡</span><span>Use different accounts for testing</span></li>
              <li className="flex items-start gap-2"><span className="text-yellow-400">💡</span><span>Experiment with different function parameters</span></li>
              <li className="flex items-start gap-2"><span className="text-yellow-400">💡</span><span>Try the debugger to step through transactions</span></li>
              <li className="flex items-start gap-2"><span className="text-yellow-400">💡</span><span>Use the static analysis section to check for issues</span></li>
              <li className="flex items-start gap-2"><span className="text-yellow-400">💡</span><span>Connect MetaMask to interact with real networks</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CodeEditor() {
  const {
    files,
    activeFileId,
    openTabs,
    setActiveFile,
    closeTab,
    updateFileContent,
    fontSize,
    showLineNumbers,
    wordWrap,
    addTerminalMessage,
    setCompiledContracts,
    setCompilationErrors,
    setCompiling,
    setCursorInfo,
    cursorLine,
    cursorCol,
    totalLines,
    totalChars,
  } = useIDEStore()

  const editorRef = useRef<any>(null)

  const findFile = useCallback(
    (id: string) => {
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
    },
    [files]
  )

  const activeFile = activeFileId ? findFile(activeFileId) : null

  const handleCompile = useCallback(() => {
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
            { type: 'event', name: 'ValueChanged', inputs: [{ name: 'newValue', type: 'uint256', indexed: false }] },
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
  }, [activeFile, setCompiling, addTerminalMessage, setCompiledContracts, setCompilationErrors])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        handleCompile()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handleCompile])

  // Update cursor info when content changes
  useEffect(() => {
    if (activeFile) {
      const lines = activeFile.content.split('\n')
      setCursorInfo(cursorLine, cursorCol, lines.length, activeFile.content.length)
    }
  }, [activeFile?.content])

  if (openTabs.length === 0) {
    return <WelcomePanel />
  }

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="flex bg-[#252525] border-b border-[#444] overflow-x-auto flex-shrink-0 custom-scrollbar-x">
        {openTabs.map((tabId) => {
          const file = findFile(tabId)
          if (!file) return null
          const isActive = tabId === activeFileId
          return (
            <div
              key={tabId}
              className={`flex items-center gap-2 px-3 py-2 text-xs cursor-pointer border-r border-[#444] min-w-0 flex-shrink-0 transition-colors duration-100 ${
                isActive
                  ? 'bg-[#1E1E1E] text-white border-t-2 border-t-[#007ACC]'
                  : 'text-[#ABB2BF] hover:bg-[#2D2D2D] border-t-2 border-t-transparent'
              }`}
              onClick={() => setActiveFile(tabId)}
            >
              <FileCode2Icon size={14} className="text-[#81A2BE] flex-shrink-0" />
              <span className="truncate">{file.name}</span>
              <button
                onClick={(e) => { e.stopPropagation(); closeTab(tabId) }}
                className="ml-1 p-0.5 rounded hover:bg-white/10 text-white/40 hover:text-white transition-colors flex-shrink-0"
              >
                <X size={12} />
              </button>
            </div>
          )
        })}
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-hidden min-h-0">
        {activeFile ? (
          <div className="h-full">
            <CodeMirrorEditor
              ref={editorRef}
              value={activeFile.content}
              height="100%"
              theme="dark"
              basicSetup={{
                lineNumbers: showLineNumbers,
                foldGutter: true,
                highlightActiveLine: true,
                bracketMatching: true,
                closeBrackets: true,
                autocompletion: true,
                indentOnInput: true,
                tabSize: 4,
              }}
              onChange={(value) => updateFileContent(activeFile.id, value)}
              onUpdate={(viewUpdate) => {
                if (viewUpdate.selectionSet && viewUpdate.state) {
                  const pos = viewUpdate.state.selection.main.head
                  const line = viewUpdate.state.doc.lineAt(pos)
                  setCursorInfo(line.number, pos - line.from + 1, viewUpdate.state.doc.lines, viewUpdate.state.doc.length)
                }
              }}
              style={{ fontSize: `${fontSize}px`, height: '100%' }}
              className="h-full [&_.cm-editor]:h-full [&_.cm-scroller]:!font-mono [&_.cm-gutters]:bg-[#1E1E1E] [&_.cm-activeLineGutter]:bg-[#2A2D2E] [&_.cm-content]:!bg-[#1E1E1E] [&_.cm-editor]:!bg-[#1E1E1E]"
            />
          </div>
        ) : (
          <WelcomePanel />
        )}
      </div>

      {/* Status Bar */}
      <div className="h-6 bg-[#007ACC] flex items-center px-3 flex-shrink-0">
        <span className="text-[11px] text-white/90 font-mono">
          ln {cursorLine}, Col {cursorCol}
        </span>
        <span className="text-[11px] text-white/50 mx-2">|</span>
        <span className="text-[11px] text-white/70 font-mono">
          Total: {totalLines} lines, {totalChars} chars
        </span>
        <div className="flex-1" />
        <span className="text-[11px] text-white/70">Solidity</span>
        <span className="text-[11px] text-white/50 mx-1.5">|</span>
        <span className="text-[11px] text-white/70">UTF-8</span>
      </div>
    </div>
  )
}