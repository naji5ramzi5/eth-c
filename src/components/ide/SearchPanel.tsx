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
    if (!query.trim()) { setResults([]); return }
    const found: typeof results = []
    for (const file of allFiles) {
      file.content.split('\n').forEach((line, i) => {
        if (line.toLowerCase().includes(query.toLowerCase())) {
          found.push({ fileId: file.id, fileName: file.name, line: i + 1, text: line.trim() })
        }
      })
    }
    setResults(found)
  }

  return (
    <div className="p-3 space-y-2">
      <div className="flex gap-1">
        <div className="flex-1 relative">
          <Search size={13} className="absolute left-2 top-1/2 -translate-y-1/2 text-[#657B83]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search..."
            className="w-full bg-[#3C3C3C] text-white text-xs pl-7 pr-2 py-1.5 rounded border border-[#555] outline-none focus:border-[#007ACC] placeholder:text-[#657B83]"
          />
        </div>
        <button onClick={handleSearch} className="px-2.5 bg-[#007ACC] text-white text-xs rounded hover:bg-[#005A9E]">Find</button>
      </div>

      {results.length > 0 ? (
        <div className="max-h-40 overflow-y-auto custom-scrollbar">
          <p className="text-[10px] text-[#657B83] px-0.5 mb-1">{results.length} results</p>
          {results.map((r, i) => (
            <button key={i} onClick={() => setActiveFile(r.fileId)} className="w-full text-left p-1.5 rounded hover:bg-white/5 mb-0.5">
              <span className="text-[10px] text-[#007ACC] font-mono">{r.fileName}:{r.line}</span>
              <p className="text-[10px] text-[#ABB2BF] font-mono truncate">{r.text}</p>
            </button>
          ))}
        </div>
      ) : query ? (
        <p className="text-[11px] text-[#657B83]">No results found</p>
      ) : null}
    </div>
  )
}