'use client'

import { useState } from 'react'
import { useIDEStore, type FileItem } from '@/store/ide-store'
import {
  FolderOpen,
  FolderClosed,
  FileCode2,
  Plus,
  FolderPlus,
  Trash2,
  Edit3,
  Check,
  X,
} from 'lucide-react'

function FileTreeItem({ item, depth = 0 }: { item: FileItem; depth?: number }) {
  const {
    activeFileId,
    setActiveFile,
    toggleFolder,
    addFile,
    addFolder,
    deleteFile,
    renameFile,
  } = useIDEStore()
  const [isRenaming, setIsRenaming] = useState(false)
  const [renameValue, setRenameValue] = useState(item.name)
  const [showContext, setShowContext] = useState(false)

  const isFolder = item.type === 'folder'
  const isActive = item.id === activeFileId && !isFolder
  const paddingLeft = depth * 16 + 8

  const handleRename = () => {
    if (renameValue.trim() && renameValue !== item.name) {
      renameFile(item.id, renameValue.trim())
    }
    setIsRenaming(false)
  }

  return (
    <div>
      <div
        className={`
          flex items-center h-7 cursor-pointer group transition-colors duration-100
          ${isActive ? 'bg-[#007ACC]/30 text-white' : 'text-[#ABB2BF] hover:bg-white/5'}
        `}
        style={{ paddingLeft }}
        onClick={() => {
          if (isFolder) toggleFolder(item.id)
          else setActiveFile(item.id)
        }}
        onContextMenu={(e) => {
          e.preventDefault()
          setShowContext(true)
        }}
      >
        {isFolder ? (
          <>
            {item.isOpen ? (
              <FolderOpen size={16} className="text-[#F0C674] mr-1.5 flex-shrink-0" />
            ) : (
              <FolderClosed size={16} className="text-[#F0C674] mr-1.5 flex-shrink-0" />
            )}
          </>
        ) : (
          <FileCode2 size={16} className="text-[#81A2BE] mr-1.5 flex-shrink-0" />
        )}

        {isRenaming ? (
          <div className="flex items-center gap-1 flex-1 min-w-0">
            <input
              autoFocus
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleRename()
                if (e.key === 'Escape') setIsRenaming(false)
              }}
              className="bg-[#3C3C3C] text-white text-xs px-1 py-0.5 rounded outline-none border border-[#007ACC] flex-1 min-w-0"
              onClick={(e) => e.stopPropagation()}
            />
            <button onClick={(e) => { e.stopPropagation(); handleRename() }} className="text-green-400 hover:text-green-300">
              <Check size={12} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setIsRenaming(false) }} className="text-red-400 hover:text-red-300">
              <X size={12} />
            </button>
          </div>
        ) : (
          <span className="text-xs truncate flex-1">{item.name}</span>
        )}

        {!isRenaming && (
          <div className="hidden group-hover:flex items-center gap-0.5 mr-1">
            {isFolder && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    addFile(item.id, 'NewFile.sol', '// New Solidity file\n')
                  }}
                  className="p-0.5 text-white/50 hover:text-white rounded"
                  title="New File"
                >
                  <Plus size={12} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    addFolder(item.id, 'NewFolder')
                  }}
                  className="p-0.5 text-white/50 hover:text-white rounded"
                  title="New Folder"
                >
                  <FolderPlus size={12} />
                </button>
              </>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsRenaming(true)
                setRenameValue(item.name)
              }}
              className="p-0.5 text-white/50 hover:text-white rounded"
              title="Rename"
            >
              <Edit3 size={12} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                deleteFile(item.id)
              }}
              className="p-0.5 text-white/50 hover:text-red-400 rounded"
              title="Delete"
            >
              <Trash2 size={12} />
            </button>
          </div>
        )}
      </div>

      {showContext && (
        <div className="fixed inset-0 z-50" onClick={() => setShowContext(false)}>
          <div
            className="absolute bg-[#2D2D2D] border border-[#444] rounded shadow-xl py-1 min-w-[140px] z-50"
            style={{ left: 80, top: 120 }}
            onClick={(e) => e.stopPropagation()}
          >
            {isFolder && (
              <>
                <button
                  onClick={() => { addFile(item.id, 'NewFile.sol', '// New file\n'); setShowContext(false) }}
                  className="w-full text-left px-3 py-1.5 text-xs text-white/80 hover:bg-[#007ACC] hover:text-white flex items-center gap-2"
                >
                  <Plus size={12} /> New File
                </button>
                <button
                  onClick={() => { addFolder(item.id, 'NewFolder'); setShowContext(false) }}
                  className="w-full text-left px-3 py-1.5 text-xs text-white/80 hover:bg-[#007ACC] hover:text-white flex items-center gap-2"
                >
                  <FolderPlus size={12} /> New Folder
                </button>
              </>
            )}
            <button
              onClick={() => { setIsRenaming(true); setRenameValue(item.name); setShowContext(false) }}
              className="w-full text-left px-3 py-1.5 text-xs text-white/80 hover:bg-[#007ACC] hover:text-white flex items-center gap-2"
            >
              <Edit3 size={12} /> Rename
            </button>
            <button
              onClick={() => { deleteFile(item.id); setShowContext(false) }}
              className="w-full text-left px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/20 flex items-center gap-2"
            >
              <Trash2 size={12} /> Delete
            </button>
          </div>
        </div>
      )}

      {isFolder && item.isOpen && item.children && (
        <div>
          {item.children.map((child) => (
            <FileTreeItem key={child.id} item={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function FileExplorer() {
  const { files, addFile, addFolder } = useIDEStore()

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 flex items-center justify-between border-b border-[#444] flex-shrink-0">
        <h3 className="text-sm font-semibold text-white">File Explorer</h3>
        <div className="flex items-center gap-1">
          <button
            onClick={() => addFile('contracts-folder', 'NewFile.sol', '// New Solidity file\n')}
            className="px-2 py-1 text-[11px] bg-[#007ACC] text-white rounded hover:bg-[#005A9E] transition-colors"
          >
            New File
          </button>
          <button
            onClick={() => addFolder(null, 'NewFolder')}
            className="px-2 py-1 text-[11px] bg-[#007ACC] text-white rounded hover:bg-[#005A9E] transition-colors"
          >
            New Folder
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto py-1 custom-scrollbar">
        {files.map((item) => (
          <FileTreeItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}