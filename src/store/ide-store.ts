import { create } from 'zustand'

export interface FileItem {
  id: string
  name: string
  type: 'file' | 'folder'
  content: string
  children?: FileItem[]
  parentId?: string | null
  isOpen?: boolean
}

export interface CompiledContract {
  name: string
  abi: any[]
  bytecode: string
  source: string
}

export interface TerminalMessage {
  id: string
  type: 'info' | 'success' | 'error' | 'warning'
  message: string
  timestamp: Date
}

export interface DeployedContract {
  address: string
  name: string
  abi: any[]
  functions: FunctionItem[]
}

export interface FunctionItem {
  name: string
  type: 'view' | 'pure' | 'payable' | 'nonpayable'
  inputs: { name: string; type: string }[]
  outputs: { name: string; type: string }[]
}

export type SidebarSection = 'files' | 'search' | 'compiler' | 'deploy' | 'debugger' | 'analysis' | 'settings'

interface IDEState {
  // Files
  files: FileItem[]
  activeFileId: string | null
  openTabs: string[]

  // Sidebar
  expandedSections: SidebarSection[]
  activePanel: SidebarSection | null
  showLeftPanel: boolean
  showTerminal: boolean

  // MetaMask
  metamaskConnected: boolean
  metamaskAddress: string | null
  metamaskBalance: string
  metamaskChainId: number | null

  // Compiler
  compilerVersion: string
  compilerLanguage: string
  autoCompile: boolean
  enableOptimization: boolean
  isCompiling: boolean
  compiledContracts: CompiledContract[]
  compilationErrors: string[]

  // Deploy
  environment: string
  selectedAccount: string
  accounts: string[]
  gasLimit: string
  value: string
  deployedContracts: DeployedContract[]
  transferConfirmed: boolean
  deployPhase: 'idle' | 'deploying' | 'deployed' | 'started'
  transactionHash: string | null
  networkFee: string
  contractAddress: string | null

  // Terminal
  terminalMessages: TerminalMessage[]

  // Settings
  fontSize: number
  terminalFontSize: number
  showLineNumbers: boolean
  wordWrap: boolean
  autoCompletion: boolean
  colorTheme: string

  // Mobile
  mobileActiveView: 'editor' | 'sidebar' | 'terminal'

  // Editor cursor
  cursorLine: number
  cursorCol: number
  totalLines: number
  totalChars: number

  // Actions
  toggleSection: (section: SidebarSection) => void
  setActiveFile: (id: string | null) => void
  addFile: (parentId: string | null, name: string, content?: string) => void
  addFolder: (parentId: string | null, name: string) => void
  deleteFile: (id: string) => void
  updateFileContent: (id: string, content: string) => void
  toggleFolder: (id: string) => void
  closeTab: (id: string) => void
  renameFile: (id: string, newName: string) => void

  toggleLeftPanel: () => void
  toggleTerminal: () => void

  setMetaMaskConnected: (connected: boolean, address?: string, balance?: string, chainId?: number) => void
  disconnectMetaMask: () => void

  setCompilerVersion: (version: string) => void
  setAutoCompile: (val: boolean) => void
  setEnableOptimization: (val: boolean) => void
  setCompiling: (val: boolean) => void
  setCompiledContracts: (contracts: CompiledContract[]) => void
  setCompilationErrors: (errors: string[]) => void

  setEnvironment: (env: string) => void
  setSelectedAccount: (account: string) => void
  setGasLimit: (limit: string) => void
  setValue: (val: string) => void
  addDeployedContract: (contract: DeployedContract) => void
  setActivePanel: (panel: SidebarSection | null) => void
  setTransferConfirmed: (val: boolean) => void
  setDeployPhase: (phase: 'idle' | 'deploying' | 'deployed' | 'started') => void
  setTransactionHash: (hash: string | null) => void
  setNetworkFee: (fee: string) => void
  setContractAddress: (addr: string | null) => void

  addTerminalMessage: (type: TerminalMessage['type'], message: string) => void
  clearTerminal: () => void

  setFontSize: (size: number) => void
  setTerminalFontSize: (size: number) => void
  setShowLineNumbers: (val: boolean) => void
  setWordWrap: (val: boolean) => void
  setAutoCompletion: (val: boolean) => void
  setColorTheme: (theme: string) => void

  setMobileActiveView: (view: 'editor' | 'sidebar' | 'terminal') => void
  setCursorInfo: (line: number, col: number, totalLines: number, totalChars: number) => void
}

const defaultSolidityCode = `/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  🎉 WELCOME TO CODE COMPILER! 🎉
 *  🚀 What is CODE COMPILER?
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * CODE COMPILER is a powerful web-based development environment for creating,
 * testing, and deploying smart contracts on Ethereum and other EVM-compatible
 * blockchain networks.
 *
 * ✨ Key Features:
 * • 📝 Code editor with syntax highlighting
 * • 🔧 Built-in Solidity compiler
 * • 🧪 Contract testing tools
 * • 🌐 Multi-network deployment
 * • 🔍 Transaction debugger
 * • 📊 Static code analysis
 * • 🔌 Multi-Wallet support
 *
 * 🎯 Perfect for:
 * • Blockchain development beginners
 * • Experienced developers for rapid prototyping
 * • Learning and experimenting with Solidity
 * • Smart contract auditing and analysis
 */

// SPDX-License-Identifier: MIT
pragma solidity ^0.8.21;

/**
 * @title SimpleStorage
 * @dev A simple contract for storing and retrieving values
 */
contract SimpleStorage {
    uint256 private storedValue;
    address public owner;

    event ValueChanged(uint256 newValue, address indexed changer);
    event OwnerTransferred(address indexed previousOwner, address indexed newOwner);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not the contract owner");
        _;
    }

    constructor() {
        owner = msg.sender;
        storedValue = 0;
    }

    function store(uint256 _value) public {
        storedValue = _value;
        emit ValueChanged(_value, msg.sender);
    }

    function retrieve() public view returns (uint256) {
        return storedValue;
    }

    function increment() public {
        storedValue += 1;
        emit ValueChanged(storedValue, msg.sender);
    }
}

/**
 * @title Token
 * @dev A basic ERC-20-like token contract
 */
contract Token {
    string public name = "CodeCompilerToken";
    string public symbol = "CCT";
    uint8 public decimals = 18;
    uint256 public totalSupply;

    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);

    constructor(uint256 _initialSupply) {
        totalSupply = _initialSupply * 10 ** uint256(decimals);
        balanceOf[msg.sender] = totalSupply;
    }

    function transfer(address _to, uint256 _value) public returns (bool) {
        require(balanceOf[msg.sender] >= _value, "Insufficient balance");
        require(_to != address(0), "Invalid address");

        balanceOf[msg.sender] -= _value;
        balanceOf[_to] += _value;

        emit Transfer(msg.sender, _to, _value);
        return true;
    }

    function approve(address _spender, uint256 _value) public returns (bool) {
        allowance[msg.sender][_spender] = _value;
        emit Approval(msg.sender, _spender, _value);
        return true;
    }

    function transferFrom(address _from, address _to, uint256 _value) public returns (bool) {
        require(balanceOf[_from] >= _value, "Insufficient balance");
        require(allowance[_from][msg.sender] >= _value, "Allowance exceeded");

        balanceOf[_from] -= _value;
        balanceOf[_to] += _value;
        allowance[_from][msg.sender] -= _value;

        emit Transfer(_from, _to, _value);
        return true;
    }
}

/**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  🛠️ HOW TO USE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ║ 1. 📝 Press Ctrl+S to compile
 * ║ 2. 🚀 Go to "Deploy & Run Transactions" tab
 * ║ 3. 🎯 Select environment (JavaScript VM for testing)
 * ║ 4. 📤 Click "Deploy" to deploy the contract
 * ║ 5. 🎮 Interact with functions in "Deployed Contracts" section
 * ║
 * ║ 💡 Tips:
 * ║ • Use different accounts for testing
 * ║ • Experiment with different function parameters
 * ║ • Try the debugger to step through transactions
 * ║ • Use the static analysis tab to check for issues
 * ║ • Multi-wallet support
 * ╚══════════════════════════
 */`

const defaultFiles: FileItem[] = [
  {
    id: 'contracts-folder',
    name: 'contracts',
    type: 'folder',
    content: '',
    isOpen: true,
    children: [
      {
        id: 'readme-file',
        name: 'README.sol',
        type: 'file',
        content: defaultSolidityCode,
        parentId: 'contracts-folder',
      },
    ],
  },
]

const defaultAccounts = [
  '0x5B38Da6a701c568545dCfcB03FcB875f56beddC4',
  '0xab48E2FC918A1B4b70FbD5863F5aC5cB83E9A1e0',
  '0xCA35b7d915458EF540aDe6068dFe2F44E8fa733c',
  '0x14723A09ACff6D2A60DcdF7aA4AFf308FDDC160C',
  '0x4B0897b0513fdC7C541B6d9D7E929C4e5364D2dB',
  '0x583031D1113aD414F02576BD6afaBfb302140225',
  '0xdD870fA1b7C4700F2BD7f44238821C26f7392148',
  '0x7EF2e0048a5DAAe5c4F27eC0864F19795c9C5e16',
]

export const useIDEStore = create<IDEState>((set, get) => ({
  files: defaultFiles,
  activeFileId: 'readme-file',
  openTabs: ['readme-file'],
  expandedSections: ['files', 'compiler'],
  activePanel: 'deploy',
  showLeftPanel: true,
  showTerminal: true,

  metamaskConnected: false,
  metamaskAddress: null,
  metamaskBalance: '0',
  metamaskChainId: null,

  compilerVersion: '0.8.21+commit.d9974bed',
  compilerLanguage: 'Solidity',
  autoCompile: false,
  enableOptimization: true,
  isCompiling: false,
  compiledContracts: [],
  compilationErrors: [],
  environment: 'Injected Provider - MetaMask',
  selectedAccount: defaultAccounts[0],
  accounts: defaultAccounts,
  gasLimit: '3000000',
  value: '0',
  deployedContracts: [],
  transferConfirmed: false,
  deployPhase: 'idle' as const,
  transactionHash: null,
  networkFee: '',
  contractAddress: null,
  terminalMessages: [],
  fontSize: 14,
  terminalFontSize: 13,
  showLineNumbers: true,
  wordWrap: false,
  autoCompletion: true,
  colorTheme: 'Dark Theme',
  mobileActiveView: 'editor',
  cursorLine: 1,
  cursorCol: 1,
  totalLines: 44,
  totalChars: 1397,

  toggleSection: (section) => {
    const { expandedSections } = get()
    set({
      expandedSections: expandedSections.includes(section)
        ? expandedSections.filter((s) => s !== section)
        : [...expandedSections, section],
    })
  },

  setActiveFile: (id) => {
    const { openTabs } = get()
    if (id && !openTabs.includes(id)) {
      set({ openTabs: [...openTabs, id], activeFileId: id })
    } else {
      set({ activeFileId: id })
    }
  },

  addFile: (parentId, name, content = '') => {
    const newFile: FileItem = {
      id: `file-${Date.now()}`,
      name,
      type: 'file',
      content,
      parentId,
    }
    const addToFileTree = (items: FileItem[]): FileItem[] =>
      items.map((item) => {
        if (item.id === parentId && item.type === 'folder') {
          return { ...item, children: [...(item.children || []), newFile], isOpen: true }
        }
        if (item.children) {
          return { ...item, children: addToFileTree(item.children) }
        }
        return item
      })
    set({ files: addToFileTree(get().files) })
    get().setActiveFile(newFile.id)
  },

  addFolder: (parentId, name) => {
    const newFolder: FileItem = {
      id: `folder-${Date.now()}`,
      name,
      type: 'folder',
      content: '',
      parentId,
      isOpen: true,
      children: [],
    }
    const addToTree = (items: FileItem[]): FileItem[] =>
      items.map((item) => {
        if (item.id === parentId && item.type === 'folder') {
          return { ...item, children: [...(item.children || []), newFolder] }
        }
        if (item.children) {
          return { ...item, children: addToTree(item.children) }
        }
        return item
      })
    set({ files: addToTree(get().files) })
  },

  deleteFile: (id) => {
    const removeFromTree = (items: FileItem[]): FileItem[] =>
      items.filter((item) => item.id !== id).map((item) => ({
        ...item,
        children: item.children ? removeFromTree(item.children) : undefined,
      }))
    const newFiles = removeFromTree(get().files)
    const newTabs = get().openTabs.filter((t) => t !== id)
    const newActive = get().activeFileId === id
      ? (newTabs.length > 0 ? newTabs[newTabs.length - 1] : null)
      : get().activeFileId
    set({ files: newFiles, openTabs: newTabs, activeFileId: newActive })
  },

  updateFileContent: (id, content) => {
    const updateInTree = (items: FileItem[]): FileItem[] =>
      items.map((item) => {
        if (item.id === id) return { ...item, content }
        if (item.children) return { ...item, children: updateInTree(item.children) }
        return item
      })
    set({ files: updateInTree(get().files) })
  },

  toggleFolder: (id) => {
    const toggleInTree = (items: FileItem[]): FileItem[] =>
      items.map((item) => {
        if (item.id === id && item.type === 'folder') return { ...item, isOpen: !item.isOpen }
        if (item.children) return { ...item, children: toggleInTree(item.children) }
        return item
      })
    set({ files: toggleInTree(get().files) })
  },

  closeTab: (id) => {
    const newTabs = get().openTabs.filter((t) => t !== id)
    const newActive = get().activeFileId === id
      ? (newTabs.length > 0 ? newTabs[newTabs.length - 1] : null)
      : get().activeFileId
    set({ openTabs: newTabs, activeFileId: newActive })
  },

  renameFile: (id, newName) => {
    const renameInTree = (items: FileItem[]): FileItem[] =>
      items.map((item) => {
        if (item.id === id) return { ...item, name: newName }
        if (item.children) return { ...item, children: renameInTree(item.children) }
        return item
      })
    set({ files: renameInTree(get().files) })
  },

  toggleLeftPanel: () => set({ showLeftPanel: !get().showLeftPanel }),
  toggleTerminal: () => set({ showTerminal: !get().showTerminal }),

  setMetaMaskConnected: (connected, address, balance, chainId) =>
    set({
      metamaskConnected: connected,
      metamaskAddress: address || null,
      metamaskBalance: balance || '0',
      metamaskChainId: chainId || null,
    }),
  disconnectMetaMask: () =>
    set({ metamaskConnected: false, metamaskAddress: null, metamaskBalance: '0', metamaskChainId: null }),

  setCompilerVersion: (version) => set({ compilerVersion: version }),
  setAutoCompile: (val) => set({ autoCompile: val }),
  setEnableOptimization: (val) => set({ enableOptimization: val }),
  setCompiling: (val) => set({ isCompiling: val }),
  setCompiledContracts: (contracts) => set({ compiledContracts: contracts }),
  setCompilationErrors: (errors) => set({ compilationErrors: errors }),

  setEnvironment: (env) => set({ environment: env }),
  setSelectedAccount: (account) => set({ selectedAccount: account }),
  setGasLimit: (limit) => set({ gasLimit: limit }),
  setValue: (val) => set({ value: val }),
  addDeployedContract: (contract) =>
    set({ deployedContracts: [...get().deployedContracts, contract] }),

  setActivePanel: (panel) => set({ activePanel: panel }),
  setTransferConfirmed: (val) => set({ transferConfirmed: val }),
  setDeployPhase: (phase) => set({ deployPhase: phase }),
  setTransactionHash: (hash) => set({ transactionHash: hash }),
  setNetworkFee: (fee) => set({ networkFee: fee }),
  setContractAddress: (addr) => set({ contractAddress: addr }),

  addTerminalMessage: (type, message) => {
    const count = get().terminalMessages.length
    set({
      terminalMessages: [
        ...get().terminalMessages,
        { id: `msg-${count}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, type, message, timestamp: new Date() },
      ],
    })
  },
  clearTerminal: () => set({ terminalMessages: [] }),

  setFontSize: (size) => set({ fontSize: size }),
  setTerminalFontSize: (size) => set({ terminalFontSize: size }),
  setShowLineNumbers: (val) => set({ showLineNumbers: val }),
  setWordWrap: (val) => set({ wordWrap: val }),
  setAutoCompletion: (val) => set({ autoCompletion: val }),
  setColorTheme: (theme) => set({ colorTheme: theme }),

  setMobileActiveView: (view) => set({ mobileActiveView: view }),
  setCursorInfo: (line, col, totalLines, totalChars) =>
    set({ cursorLine: line, cursorCol: col, totalLines, totalChars }),
}))