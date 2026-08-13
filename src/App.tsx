 import { useState, useRef, useEffect } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type Category = 'Computer Science' | 'Psychology' | 'Design' | 'Mathematics' | 'Business' | 'Science' | 'Literature'
type BookStatus = 'Available' | 'Low Stock' | 'Unavailable'
type NavItem = 'Dashboard' | 'Books' | 'Members' | 'Borrowed Books' | 'Returned Books' | 'Categories' | 'Reports' | 'Settings'

type Book = {
  id: number
  title: string
  author: string
  isbn: string
  category: Category
  publisher: string
  year: number
  quantity: number
  available: number
  cover: string
}

// ─── Sample Data ──────────────────────────────────────────────────────────────

const INITIAL_BOOKS: Book[] = [
  {
    id: 1,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '978-0132350884',
    category: 'Computer Science',
    publisher: 'Prentice Hall',
    year: 2008,
    quantity: 12,
    available: 8,
    cover: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=64&h=88&fit=crop&auto=format',
  },
  {
    id: 2,
    title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    isbn: '978-0135957059',
    category: 'Computer Science',
    publisher: 'Addison-Wesley',
    year: 2019,
    quantity: 8,
    available: 2,
    cover: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=64&h=88&fit=crop&auto=format',
  },
  {
    id: 3,
    title: 'Atomic Habits',
    author: 'James Clear',
    isbn: '978-0735211292',
    category: 'Psychology',
    publisher: 'Avery',
    year: 2018,
    quantity: 15,
    available: 15,
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=64&h=88&fit=crop&auto=format',
  },
  {
    id: 4,
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    isbn: '978-0262033848',
    category: 'Mathematics',
    publisher: 'MIT Press',
    year: 2009,
    quantity: 20,
    available: 0,
    cover: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=64&h=88&fit=crop&auto=format',
  },
  {
    id: 5,
    title: "Don't Make Me Think",
    author: 'Steve Krug',
    isbn: '978-0321965516',
    category: 'Design',
    publisher: 'New Riders',
    year: 2014,
    quantity: 6,
    available: 4,
    cover: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=64&h=88&fit=crop&auto=format',
  },
  {
    id: 6,
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    isbn: '978-0374533557',
    category: 'Psychology',
    publisher: 'Farrar, Straus and Giroux',
    year: 2011,
    quantity: 10,
    available: 6,
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=64&h=88&fit=crop&auto=format',
  },
  {
    id: 7,
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    isbn: '978-0465050659',
    category: 'Design',
    publisher: 'Basic Books',
    year: 2013,
    quantity: 7,
    available: 1,
    cover: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=64&h=88&fit=crop&auto=format',
  },
  {
    id: 8,
    title: 'Zero to One',
    author: 'Peter Thiel',
    isbn: '978-0804139021',
    category: 'Business',
    publisher: 'Crown Business',
    year: 2014,
    quantity: 9,
    available: 9,
    cover: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=64&h=88&fit=crop&auto=format',
  },
]

const CATEGORIES: Category[] = ['Computer Science', 'Psychology', 'Design', 'Mathematics', 'Business', 'Science', 'Literature']

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getStatus(book: Book): BookStatus {
  if (book.available === 0) return 'Unavailable'
  if (book.available / book.quantity < 0.25) return 'Low Stock'
  return 'Available'
}

function statusBadge(status: BookStatus) {
  const styles: Record<BookStatus, string> = {
    Available: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Low Stock': 'bg-amber-50 text-amber-700 border-amber-200',
    Unavailable: 'bg-red-50 text-red-600 border-red-200',
  }
  const dots: Record<BookStatus, string> = {
    Available: 'bg-emerald-500',
    'Low Stock': 'bg-amber-500',
    Unavailable: 'bg-red-500',
  }
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status]}`} />
      {status}
    </span>
  )
}

function categoryBadge(cat: Category) {
  const map: Record<Category, string> = {
    'Computer Science': 'bg-indigo-50 text-indigo-700',
    Psychology: 'bg-purple-50 text-purple-700',
    Design: 'bg-pink-50 text-pink-700',
    Mathematics: 'bg-blue-50 text-blue-700',
    Business: 'bg-orange-50 text-orange-700',
    Science: 'bg-teal-50 text-teal-700',
    Literature: 'bg-rose-50 text-rose-700',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${map[cat]}`}>
      {cat}
    </span>
  )
}

// ─── Icons ────────────────────────────────────────────────────────────────────

const Icon = {
  books: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  members: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  borrowed: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  ),
  returned: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-3.13" />
    </svg>
  ),
  categories: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  ),
  reports: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  logout: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
  search: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  bell: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  dotsH: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
    </svg>
  ),
  plus: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  eye: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
    </svg>
  ),
  edit: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  ),
  trash: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  ),
  upload: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
    </svg>
  ),
  chevronDown: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
  filter: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  ),
  chevronLeft: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  ),
  chevronRight: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  warning: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  arrowLeft: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
    </svg>
  ),
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Sidebar({ active, onNav, collapsed, onToggle }: {
  active: NavItem; onNav: (n: NavItem) => void; collapsed: boolean; onToggle: () => void
}) {
  const navItems: { key: NavItem; icon: React.ReactNode }[] = [
    { key: 'Dashboard', icon: Icon.dashboard },
    { key: 'Books', icon: Icon.books },
    { key: 'Members', icon: Icon.members },
    { key: 'Borrowed Books', icon: Icon.borrowed },
    { key: 'Returned Books', icon: Icon.returned },
    { key: 'Categories', icon: Icon.categories },
    { key: 'Reports', icon: Icon.reports },
    { key: 'Settings', icon: Icon.settings },
  ]

  return (
    <aside
      className="flex flex-col h-full border-r border-slate-200 bg-white transition-all duration-300 flex-shrink-0"
      style={{ width: collapsed ? 68 : 240 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-100" style={{ minHeight: 72 }}>
        <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinecap="round" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        </div>
        {!collapsed && (
          <div>
            <p className="text-sm font-700 text-slate-900 leading-tight" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>LibraFlow</p>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">University Library</p>
          </div>
        )}
        <button
          onClick={onToggle}
          className="ml-auto text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100"
          aria-label="Toggle sidebar"
        >
          {collapsed ? Icon.chevronRight : Icon.chevronLeft}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 p-3 flex-1 overflow-y-auto">
        {navItems.map(({ key, icon }) => {
          const isActive = active === key
          return (
            <button
              key={key}
              onClick={() => onNav(key)}
              title={collapsed ? key : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all w-full text-left group relative
                ${isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
            >
              <span className={`flex-shrink-0 ${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                {icon}
              </span>
              {!collapsed && <span>{key}</span>}
              {isActive && !collapsed && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-slate-100 flex flex-col gap-1">
        <button
          title={collapsed ? 'Logout' : undefined}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all w-full text-left group"
        >
          <span className="flex-shrink-0 text-slate-400 group-hover:text-red-500">{Icon.logout}</span>
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}

function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200 flex-shrink-0" style={{ minHeight: 72 }}>
      <div>
        <h1 className="text-xl font-700 text-slate-900" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button className="relative w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors">
          {Icon.search}
        </button>
        <button className="relative w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors">
          {Icon.bell}
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 border-2 border-white" />
        </button>
        <div className="w-px h-8 bg-slate-200" />
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
            EA
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800 leading-tight">Emma Anderson</p>
            <p className="text-xs text-slate-400">Librarian</p>
          </div>
        </div>
      </div>
    </header>
  )
}

function StatCard({ icon, value, label, sub, color }: {
  icon: React.ReactNode; value: string | number; label: string; sub: string; color: string
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
        <span className="text-xs text-slate-400 font-medium bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
          {sub}
        </span>
      </div>
      <div>
        <p className="text-3xl font-700 text-slate-900 leading-none" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>{value}</p>
        <p className="text-sm text-slate-500 mt-1.5">{label}</p>
      </div>
    </div>
  )
}

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-100">
      {[...Array(8)].map((_, i) => (
        <td key={i} className="px-5 py-4">
          <div className="h-4 bg-slate-100 rounded-lg animate-pulse" style={{ width: i === 0 ? '60%' : i === 7 ? '30%' : '70%' }} />
        </td>
      ))}
    </tr>
  )
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
      <div className="w-24 h-24 rounded-3xl bg-indigo-50 flex items-center justify-center mb-6">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-slate-800 mb-2">No books found</h3>
      <p className="text-sm text-slate-500 mb-6 max-w-xs">
        Add your first book to start managing your library collection.
      </p>
      <button
        onClick={onAdd}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
      >
        {Icon.plus} Add Book
      </button>
    </div>
  )
}

// ─── Action Menu ──────────────────────────────────────────────────────────────

function ActionMenu({ onView, onEdit, onDelete }: { onView: () => void; onEdit: () => void; onDelete: () => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors"
      >
        {Icon.dotsH}
      </button>
      {open && (
        <div className="absolute right-0 top-10 w-40 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-20 py-1">
          {[
            { label: 'View Details', icon: Icon.eye, action: onView, cls: 'text-slate-700 hover:bg-slate-50' },
            { label: 'Edit Book', icon: Icon.edit, action: onEdit, cls: 'text-slate-700 hover:bg-slate-50' },
            { label: 'Delete', icon: Icon.trash, action: onDelete, cls: 'text-red-600 hover:bg-red-50' },
          ].map(({ label, icon, action, cls }) => (
            <button
              key={label}
              onClick={() => { action(); setOpen(false) }}
              className={`flex items-center gap-2.5 w-full px-3.5 py-2.5 text-sm font-medium transition-colors ${cls}`}
            >
              {icon} {label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Modal Shell ──────────────────────────────────────────────────────────────

function Modal({ title, onClose, children, footer }: {
  title: string; onClose: () => void; children: React.ReactNode; footer: React.ReactNode
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <h2 className="text-lg font-700 text-slate-900" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>{title}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto flex-1 px-6 py-5">{children}</div>
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
          {footer}
        </div>
      </div>
    </div>
  )
}

// ─── Book Form ────────────────────────────────────────────────────────────────

type BookFormData = {
  title: string; author: string; isbn: string; category: Category | ''
  publisher: string; year: string; quantity: string
}

const EMPTY_FORM: BookFormData = { title: '', author: '', isbn: '', category: '', publisher: '', year: '', quantity: '' }

function fieldCls(val: string, submitted: boolean) {
  const base = 'w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400 transition-colors focus:ring-0'
  if (submitted && !val.trim()) return `${base} border-red-300 bg-red-50 focus:border-red-400`
  return `${base} border-slate-200 bg-white hover:border-slate-300 focus:border-indigo-400`
}

function BookForm({ data, onChange, submitted }: {
  data: BookFormData
  onChange: (k: keyof BookFormData, v: string) => void
  submitted: boolean
}) {
  const f = (k: keyof BookFormData) => ({
    value: data[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => onChange(k, e.target.value),
    className: fieldCls(data[k], submitted),
  })

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Book Title *</label>
          <input {...f('title')} type="text" placeholder="e.g. Clean Code" />
          {submitted && !data.title.trim() && <p className="text-xs text-red-500">Title is required</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Author *</label>
          <input {...f('author')} type="text" placeholder="e.g. Robert C. Martin" />
          {submitted && !data.author.trim() && <p className="text-xs text-red-500">Author is required</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">ISBN *</label>
          <input {...f('isbn')} type="text" placeholder="e.g. 978-0132350884" />
          {submitted && !data.isbn.trim() && <p className="text-xs text-red-500">ISBN is required</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Category *</label>
          <div className="relative">
            <select {...f('category')} style={{ appearance: 'none' }}>
              <option value="">Select category</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">{Icon.chevronDown}</span>
          </div>
          {submitted && !data.category && <p className="text-xs text-red-500">Category is required</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Publisher</label>
          <input {...f('publisher')} type="text" placeholder="e.g. Prentice Hall" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Publication Year</label>
          <input {...f('year')} type="number" placeholder="e.g. 2023" min="1800" max="2030" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Quantity *</label>
          <input {...f('quantity')} type="number" placeholder="e.g. 10" min="1" />
          {submitted && !data.quantity && <p className="text-xs text-red-500">Quantity is required</p>}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Book Cover</label>
        <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center gap-2 text-center cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition-colors group">
          <span className="text-slate-400 group-hover:text-indigo-500 transition-colors">{Icon.upload}</span>
          <p className="text-sm text-slate-600">Drop image here or <span className="text-indigo-600 font-medium">browse</span></p>
          <p className="text-xs text-slate-400">PNG, JPG up to 5MB</p>
        </div>
      </div>
    </div>
  )
}

// ─── Book Detail View ─────────────────────────────────────────────────────────

function BookDetailView({ book, onBack, onEdit, onDelete }: {
  book: Book; onBack: () => void; onEdit: () => void; onDelete: () => void
}) {
  const status = getStatus(book)
  return (
    <div className="flex flex-col gap-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 font-medium transition-colors"
      >
        {Icon.arrowLeft} Back to Books
      </button>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 h-32" />
        <div className="px-8 pb-8">
          <div className="flex gap-7 -mt-14 items-end">
            <div
              className="w-24 h-32 rounded-2xl border-4 border-white shadow-lg object-cover bg-slate-200 overflow-hidden flex-shrink-0"
              style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.15)' }}
            >
              <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
            </div>
            <div className="pb-2 flex-1 min-w-0">
              <h2 className="text-2xl font-700 text-slate-900 leading-tight" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>{book.title}</h2>
              <p className="text-base text-slate-500 mt-1">{book.author}</p>
              <div className="flex items-center gap-2 mt-3">
                {categoryBadge(book.category)}
                {statusBadge(status)}
              </div>
            </div>
            <div className="flex gap-3 pb-2 flex-shrink-0">
              <button
                onClick={onEdit}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
              >
                {Icon.edit} Edit Book
              </button>
              <button
                onClick={onDelete}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors shadow-sm shadow-red-200"
              >
                {Icon.trash} Delete
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            {[
              { label: 'ISBN', value: book.isbn },
              { label: 'Publisher', value: book.publisher },
              { label: 'Year', value: book.year },
              { label: 'Category', value: book.category },
            ].map(({ label, value }) => (
              <div key={label} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
                <p className="text-sm font-semibold text-slate-800">{value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4">
            {[
              { label: 'Total Copies', value: book.quantity, color: 'text-slate-900' },
              { label: 'Available', value: book.available, color: 'text-emerald-600' },
              { label: 'Borrowed', value: book.quantity - book.available, color: 'text-indigo-600' },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-slate-50 rounded-xl p-5 border border-slate-100 text-center">
                <p className={`text-3xl font-700 ${color}`} style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>{value}</p>
                <p className="text-sm text-slate-500 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────────

type Modal = null | 'add' | 'edit' | 'delete' | 'detail'

export default function App() {
  const [nav, setNav] = useState<NavItem>('Books')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS)
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState<Category | ''>('')
  const [availFilter, setAvailFilter] = useState<'' | 'available' | 'unavailable'>('')
  const [sortBy, setSortBy] = useState<'title' | 'author' | 'year'>('title')
  const [loading, setLoading] = useState(false)
  const [modal, setModal] = useState<Modal>(null)
  const [activeBook, setActiveBook] = useState<Book | null>(null)
  const [detailBook, setDetailBook] = useState<Book | null>(null)
  const [formData, setFormData] = useState<BookFormData>(EMPTY_FORM)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [page, setPage] = useState(1)
  const PER_PAGE = 6

  // Filter + sort
  const filtered = books
    .filter((b) => {
      const q = search.toLowerCase()
      const matchSearch = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.isbn.includes(q)
      const matchCat = !catFilter || b.category === catFilter
      const matchAvail = !availFilter || (availFilter === 'available' ? b.available > 0 : b.available === 0)
      return matchSearch && matchCat && matchAvail
    })
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      if (sortBy === 'author') return a.author.localeCompare(b.author)
      return b.year - a.year
    })

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const simulateLoading = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 800)
  }

  const openAdd = () => {
    setFormData(EMPTY_FORM)
    setFormSubmitted(false)
    setModal('add')
  }

  const openEdit = (book: Book) => {
    setActiveBook(book)
    setFormData({
      title: book.title, author: book.author, isbn: book.isbn,
      category: book.category, publisher: book.publisher,
      year: String(book.year), quantity: String(book.quantity),
    })
    setFormSubmitted(false)
    setModal('edit')
  }

  const openDelete = (book: Book) => { setActiveBook(book); setModal('delete') }
  const openDetail = (book: Book) => { setDetailBook(book); setModal('detail') }
  const closeModal = () => { setModal(null); setActiveBook(null) }

  const isFormValid = () => formData.title.trim() && formData.author.trim() && formData.isbn.trim() && formData.category && formData.quantity

  const handleAdd = () => {
    setFormSubmitted(true)
    if (!isFormValid()) return
    const id = Math.max(0, ...books.map((b) => b.id)) + 1
    setBooks((prev) => [...prev, {
      id, title: formData.title, author: formData.author, isbn: formData.isbn,
      category: formData.category as Category, publisher: formData.publisher || '—',
      year: Number(formData.year) || new Date().getFullYear(),
      quantity: Number(formData.quantity), available: Number(formData.quantity),
      cover: `https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=64&h=88&fit=crop&auto=format`,
    }])
    simulateLoading()
    closeModal()
  }

  const handleEdit = () => {
    setFormSubmitted(true)
    if (!isFormValid() || !activeBook) return
    setBooks((prev) => prev.map((b) => b.id !== activeBook.id ? b : {
      ...b, title: formData.title, author: formData.author, isbn: formData.isbn,
      category: formData.category as Category, publisher: formData.publisher || b.publisher,
      year: Number(formData.year) || b.year, quantity: Number(formData.quantity),
      available: Math.min(b.available, Number(formData.quantity)),
    }))
    if (detailBook?.id === activeBook.id) {
      setDetailBook((prev) => prev && { ...prev, title: formData.title, author: formData.author, isbn: formData.isbn })
    }
    simulateLoading()
    closeModal()
  }

  const handleDelete = () => {
    if (!activeBook) return
    setBooks((prev) => prev.filter((b) => b.id !== activeBook.id))
    if (detailBook?.id === activeBook.id) setDetailBook(null)
    simulateLoading()
    closeModal()
  }

  const totalBooks = books.reduce((s, b) => s + b.quantity, 0)
  const availableBooks = books.reduce((s, b) => s + b.available, 0)
  const borrowedBooks = totalBooks - availableBooks
  const totalCategories = new Set(books.map((b) => b.category)).size

  const dropCls = 'pl-3.5 pr-8 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 hover:border-slate-300 focus:border-indigo-400 transition-colors appearance-none cursor-pointer'

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar
        active={nav}
        onNav={(n) => { setNav(n); if (n === 'Books') { setDetailBook(null); setModal(null) } }}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
      />

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Topbar
          title={nav}
          subtitle={nav === 'Books' ? 'Manage your library collection' : undefined}
        />

        {/* Content */}
        <main className="flex-1 overflow-y-auto px-8 py-6">
          {nav !== 'Books' ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-200 flex items-center justify-center text-slate-400">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-700">{nav}</h3>
                <p className="text-sm text-slate-400 mt-1">This section is coming soon.</p>
              </div>
            </div>
          ) : detailBook ? (
            <BookDetailView
              book={detailBook}
              onBack={() => setDetailBook(null)}
              onEdit={() => openEdit(detailBook)}
              onDelete={() => openDelete(detailBook)}
            />
          ) : (
            <div className="flex flex-col gap-6 max-w-screen-xl mx-auto">
              {/* Page header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-700 text-slate-900" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>Books</h2>
                  <p className="text-sm text-slate-500 mt-0.5">Manage your library collection</p>
                </div>
                <button
                  onClick={openAdd}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 active:bg-indigo-800 transition-colors shadow-sm shadow-indigo-200"
                >
                  {Icon.plus} Add Book
                </button>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>}
                  value={totalBooks}
                  label="Total Books"
                  sub={`${books.length} titles`}
                  color="bg-indigo-50"
                />
                <StatCard
                  icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>}
                  value={availableBooks}
                  label="Available Books"
                  sub="ready to borrow"
                  color="bg-emerald-50"
                />
                <StatCard
                  icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 .49-3.13" /></svg>}
                  value={borrowedBooks}
                  label="Borrowed Books"
                  sub="currently out"
                  color="bg-amber-50"
                />
                <StatCard
                  icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>}
                  value={totalCategories}
                  label="Categories"
                  sub="subject areas"
                  color="bg-violet-50"
                />
              </div>

              {/* Toolbar */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center gap-3 shadow-sm">
                <div className="relative flex-1 min-w-52">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">{Icon.search}</span>
                  <input
                    type="text"
                    placeholder="Search books by title, author or ISBN..."
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 placeholder-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:bg-white transition-colors"
                  />
                </div>
                <div className="relative">
                  <select value={catFilter} onChange={(e) => { setCatFilter(e.target.value as Category | ''); setPage(1) }} className={dropCls}>
                    <option value="">All Categories</option>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">{Icon.chevronDown}</span>
                </div>
                <div className="relative">
                  <select value={availFilter} onChange={(e) => { setAvailFilter(e.target.value as typeof availFilter); setPage(1) }} className={dropCls}>
                    <option value="">All Availability</option>
                    <option value="available">Available</option>
                    <option value="unavailable">Unavailable</option>
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">{Icon.chevronDown}</span>
                </div>
                <div className="relative">
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)} className={dropCls}>
                    <option value="title">Sort: Title</option>
                    <option value="author">Sort: Author</option>
                    <option value="year">Sort: Year</option>
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">{Icon.chevronDown}</span>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                  {Icon.filter} Filters
                </button>
              </div>

              {/* Table */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-700">
                    {filtered.length} {filtered.length === 1 ? 'book' : 'books'} found
                  </p>
                  <p className="text-xs text-slate-400">
                    Page {page} of {Math.max(1, totalPages)}
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50">
                        {['Book', 'Author', 'ISBN', 'Category', 'Quantity', 'Available', 'Status', 'Actions'].map((h) => (
                          <th
                            key={h}
                            className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {loading
                        ? [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
                        : paged.length === 0
                          ? (
                            <tr>
                              <td colSpan={8}>
                                <EmptyState onAdd={openAdd} />
                              </td>
                            </tr>
                          )
                          : paged.map((book) => {
                            const status = getStatus(book)
                            return (
                              <tr key={book.id} className="border-b border-slate-50 hover:bg-slate-50/70 transition-colors group">
                                <td className="px-5 py-4">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-13 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200" style={{ width: 40, height: 52 }}>
                                      <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="font-semibold text-slate-800 truncate max-w-44">{book.title}</p>
                                      <p className="text-xs text-slate-400 mt-0.5">{book.year}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-5 py-4 text-slate-600 whitespace-nowrap">{book.author}</td>
                                <td className="px-5 py-4">
                                  <span className="font-mono text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">{book.isbn}</span>
                                </td>
                                <td className="px-5 py-4">{categoryBadge(book.category)}</td>
                                <td className="px-5 py-4 text-slate-700 font-medium text-center">{book.quantity}</td>
                                <td className="px-5 py-4 text-slate-700 font-medium text-center">
                                  <span className={book.available === 0 ? 'text-red-500' : book.available <= 2 ? 'text-amber-600' : 'text-emerald-600'}>
                                    {book.available}
                                  </span>
                                </td>
                                <td className="px-5 py-4">{statusBadge(status)}</td>
                                <td className="px-5 py-4">
                                  <ActionMenu
                                    onView={() => openDetail(book)}
                                    onEdit={() => openEdit(book)}
                                    onDelete={() => openDelete(book)}
                                  />
                                </td>
                              </tr>
                            )
                          })}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-white">
                    <p className="text-sm text-slate-500">
                      Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
                    </p>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        {Icon.chevronLeft}
                      </button>
                      {[...Array(totalPages)].map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setPage(i + 1)}
                          className={`w-9 h-9 rounded-lg border text-sm font-medium transition-colors ${
                            page === i + 1
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                      <button
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                        className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        {Icon.chevronRight}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ── Modals ─────────────────────────────────────────────────────────── */}

      {modal === 'add' && (
        <Modal
          title="Add New Book"
          onClose={closeModal}
          footer={
            <>
              <button onClick={closeModal} className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleAdd}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
              >
                Add Book
              </button>
            </>
          }
        >
          <BookForm data={formData} onChange={(k, v) => setFormData((p) => ({ ...p, [k]: v }))} submitted={formSubmitted} />
        </Modal>
      )}

      {modal === 'edit' && activeBook && (
        <Modal
          title="Edit Book"
          onClose={closeModal}
          footer={
            <>
              <button onClick={closeModal} className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleEdit}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
              >
                Save Changes
              </button>
            </>
          }
        >
          <BookForm data={formData} onChange={(k, v) => setFormData((p) => ({ ...p, [k]: v }))} submitted={formSubmitted} />
        </Modal>
      )}

      {modal === 'delete' && activeBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-7 flex flex-col items-center text-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center text-red-500">
                {Icon.warning}
              </div>
              <div>
                <h2 className="text-xl font-700 text-slate-900" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>Delete Book?</h2>
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                  Are you sure you want to delete <span className="font-semibold text-slate-700">"{activeBook.title}"</span>?
                  This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50">
              <button onClick={closeModal} className="flex-1 px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-white transition-colors">
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-5 py-2.5 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 active:bg-red-800 transition-colors shadow-sm shadow-red-200"
              >
                Delete Book
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === 'detail' && detailBook && !detailBook && (
        <div />
      )}
    </div>
  )
}
