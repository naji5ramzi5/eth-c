'use client'

import { useState } from 'react'
import { useIDEStore, type FileItem } from '@/store/ide-store'
import { Search, X } from 'lucide-react'

function getAllFiles(items: FileItem[]): { id: string; name: string; content: string }[] {
  const result: { id: string; name: string; content: string }[] = []
  for (const item of items) {
    if (item.type === 'file') result.push({ id: item.id, name: item.name, content: item.content })
    if (item.children) result.push(...getAllFiles(item.children))
  }
  return result
}

export default function SearchPanel() {
  const { files, setActiveFile } = useIDEStore()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<{ fileId: string; fileName: string; line: number; text: string }[]>([])

  const allFiles = getAllFiles(files)

  const handleSearch = () => {
    if (!query.trim()) {
      setResults([])
      return
    }
    const found: typeof results = []
    for (const file of allFiles) {
      const lines = file.content.split('\n')
      lines.forEach((line, i) => {
        if (line.toLowerCase().includes(query.toLowerCase())) {
          found.push({
            fileId: file.id,
            fileName: file.name,
            line: i + 1,
            text: line.trim(),
          })
        }
      })
    }
    setResults(found)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-[#444] flex-shrink-0">
        <h3 className="text-sm font-semibold text-white">Search</h3>
      </div>
      <div className="p-3 space-y-2 flex-shrink-0">
        <div className="flex gap-1.5">
          <div className="flex-1 relative">
            <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-[#657B83]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search in files..."
              className="w-full bg-[#3C3C3C] text-white text-xs pl-7 pr-2.5 py-2 rounded border border-[#555] outline-none focus:border-[#007ACC] placeholder:text-[#657B83]"
            />
          </div>
          <button
            onClick={handleSearch}
            className="px-3 bg-[#007ACC] text-white text-xs rounded hover:bg-[#005A9E] transition-colors"
          >
            Find
          </button>
        </div>
        {query && (
          <button
            onClick={() => { setQuery(''); setResults([]) }}
            className="text-xs text-[#657B83] hover:text-white flex items-center gap-1"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {results.length > 0 ? (
          <div className="px-2 pb-2">
            <p className="text-[10px] text-[#657B83] px-1 mb-1">{results.length} results</p>
            {results.map((r, i) => (
              <button
                key={i}
                onClick={() => setActiveFile(r.fileId)}
                className="w-full text-left p-2 rounded hover:bg-white/5 mb-0.5"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#007ACC] font-mono">{r.fileName}:{r.line}</span>
                </div>
                <p className="text-[11px] text-[#ABB2BF] font-mono truncate mt-0.5">{r.text}</p>
              </button>
            ))}
          </div>
        ) : query ? (
          <div className="text-center py-8">
            <p className="text-xs text-[#657B83]">No results found</p>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-xs text-[#657B83]">Type to search across all files</p>
          </div>
        )}
      </div>
    </div>
  )
}