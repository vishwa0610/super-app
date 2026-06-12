import { useState, useMemo, useEffect } from 'react'
import { Search, SlidersHorizontal, X, TrendingUp, TrendingDown, ArrowUpRight, CheckCircle, Clock, XCircle } from 'lucide-react'
import { api } from '../../services/api'
import { transformTxn, groupLabel, CATEGORIES } from '../../utils/txnMeta'
import FilterSheet from './FilterSheet'

const STATUS_META = {
  Success: { icon: CheckCircle, cls: 'text-green-500',  bg: 'bg-green-50  dark:bg-green-900/30',  label: 'Success' },
  Pending: { icon: Clock,       cls: 'text-amber-500',  bg: 'bg-amber-50  dark:bg-amber-900/30',  label: 'Pending' },
  Failed:  { icon: XCircle,     cls: 'text-red-500',    bg: 'bg-red-50    dark:bg-red-900/30',    label: 'Failed'  },
}

const DEFAULT_FILTERS = { type: 'all', dateRange: 'all', categories: [] }

function fmt(n) { return '₹' + n.toLocaleString('en-IN') }

const TODAY = new Date().toISOString().slice(0, 10)

function cutoffForRange(range) {
  const days = { today: 0, week: 6, month: 29 }
  const d = days[range]
  if (d === undefined) return null
  const cutoff = new Date(TODAY)
  cutoff.setDate(cutoff.getDate() - d)
  return cutoff.toISOString().slice(0, 10)
}

export default function TransactionHistory() {
  const [allTxns,    setAllTxns]    = useState([])
  const [loadingTxn, setLoadingTxn] = useState(true)
  const [query,      setQuery]      = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [filters,    setFilters]    = useState(DEFAULT_FILTERS)
  const [activeCat,  setActiveCat]  = useState('All')
  const [expandedTx, setExpandedTx] = useState(null)

  useEffect(() => {
    api.get('/transactions?limit=100')
      .then(res => setAllTxns(res.data.map(transformTxn)))
      .catch(() => {})
      .finally(() => setLoadingTxn(false))
  }, [])

  const filtered = useMemo(() => {
    const cutoff = cutoffForRange(filters.dateRange)
    return allTxns.filter(tx => {
      if (filters.type !== 'all' && tx.type !== filters.type) return false
      if (filters.categories.length && !filters.categories.includes(tx.category)) return false
      if (cutoff && tx.isoDate < cutoff) return false
      if (activeCat !== 'All' && tx.category !== activeCat) return false
      if (query) {
        const q = query.toLowerCase()
        if (!tx.name.toLowerCase().includes(q) && !String(tx.amount).includes(q)) return false
      }
      return true
    })
  }, [allTxns, filters, activeCat, query])

  const totalIn  = filtered.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0)
  const totalOut = filtered.filter(t => t.type === 'debit' ).reduce((s, t) => s + t.amount, 0)

  const grouped = useMemo(() => {
    const map = {}
    filtered.forEach(tx => {
      if (!map[tx.isoDate]) map[tx.isoDate] = []
      map[tx.isoDate].push(tx)
    })
    return Object.keys(map)
      .sort((a, b) => b.localeCompare(a))
      .map(isoDate => ({ date: isoDate, label: groupLabel(isoDate), txns: map[isoDate] }))
  }, [filtered])

  const filterCount =
    (filters.type !== 'all' ? 1 : 0) +
    (filters.dateRange !== 'all' ? 1 : 0) +
    filters.categories.length

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 transition-colors">

      {/* ── Teal/emerald gradient hero ── */}
      <div className="bg-gradient-to-br from-violet-700 via-indigo-600 to-blue-600 relative overflow-hidden px-5 pt-12 pb-16">
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-14 -left-12 w-36 h-36 bg-indigo-300/20 rounded-full blur-3xl pointer-events-none" />

        {/* Title row */}
        <div className="flex items-center justify-between mb-5 relative z-10">
          <div>
            <p className="text-indigo-200 text-xs uppercase tracking-widest font-medium">PayZ</p>
            <h1 className="text-white text-xl font-bold mt-0.5">Transaction History</h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition backdrop-blur-sm"
            >
              <Search size={18} className="text-white" />
            </button>
            <button
              onClick={() => setShowFilter(true)}
              className="relative w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition backdrop-blur-sm"
            >
              <SlidersHorizontal size={18} className="text-white" />
              {filterCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-400 rounded-full text-white text-[10px] flex items-center justify-center font-bold">
                  {filterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Stats tiles */}
        <div className="flex gap-3 relative z-10">
          <div className="flex-1 flex items-center gap-3 bg-white/15 backdrop-blur-sm rounded-2xl px-4 py-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <TrendingUp size={18} className="text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-white font-bold text-base leading-tight">{fmt(totalIn)}</p>
              <p className="text-indigo-100 text-xs">Money In</p>
            </div>
          </div>
          <div className="flex-1 flex items-center gap-3 bg-white/15 backdrop-blur-sm rounded-2xl px-4 py-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <TrendingDown size={18} className="text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-white font-bold text-base leading-tight">{fmt(totalOut)}</p>
              <p className="text-indigo-100 text-xs">Money Out</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Floating content card ── */}
      <div
        className="bg-white dark:bg-gray-900 rounded-t-[2rem] -mt-8 relative z-10 min-h-[60vh] transition-colors"
        style={{ boxShadow: '0 -6px 24px rgba(0,0,0,0.12)' }}
      >
        {/* Sticky category / search bar */}
        <div className="sticky top-0 z-30 bg-white dark:bg-gray-900 rounded-t-[2rem] transition-colors">
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-10 h-1 bg-gray-300 dark:bg-gray-600 rounded-full" />
          </div>

          {searchOpen ? (
            <div className="flex items-center gap-3 px-4 pb-3 border-b border-gray-100 dark:border-gray-800">
              <div className="flex-1 flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2.5 gap-2">
                <Search size={16} className="text-gray-400 flex-shrink-0" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search transactions…"
                  className="flex-1 bg-transparent text-gray-800 dark:text-gray-100 placeholder-gray-400 text-sm focus:outline-none"
                />
                {query && (
                  <button onClick={() => setQuery('')}>
                    <X size={14} className="text-gray-400" />
                  </button>
                )}
              </div>
              <button
                onClick={() => { setSearchOpen(false); setQuery('') }}
                className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex gap-2 px-4 pb-3 overflow-x-auto scrollbar-hide border-b border-gray-100 dark:border-gray-800">
              {['All', ...CATEGORIES].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition
                    ${activeCat === cat
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="px-4 pt-3 pb-6 space-y-4">

          {/* Transaction count + clear */}
          {(filtered.length > 0 || filterCount > 0) && (
            <div className="flex items-center justify-between">
              <p className="text-gray-500 dark:text-gray-400 text-xs font-medium">
                {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
                {activeCat !== 'All' && ` · ${activeCat}`}
              </p>
              {filterCount > 0 && (
                <button
                  onClick={() => { setFilters(DEFAULT_FILTERS); setActiveCat('All') }}
                  className="text-red-500 text-xs font-semibold"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}

          {/* Loading skeleton */}
          {loadingTxn && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm divide-y divide-gray-50 dark:divide-gray-700">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-36" />
                    <div className="h-2.5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-24" />
                  </div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-16" />
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loadingTxn && grouped.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center">
                <Search size={28} className="text-gray-400 dark:text-gray-500" />
              </div>
              <p className="text-gray-700 dark:text-gray-300 font-semibold">No transactions found</p>
              <p className="text-gray-400 dark:text-gray-500 text-sm text-center max-w-xs">
                Try adjusting your filters or search query.
              </p>
              <button
                onClick={() => { setFilters(DEFAULT_FILTERS); setActiveCat('All'); setQuery('') }}
                className="mt-1 text-indigo-600 dark:text-indigo-400 text-sm font-semibold"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Grouped transactions */}
          {!loadingTxn && grouped.map(group => (
            <div key={group.date}>
              {/* Date group header */}
              <div className="flex items-center gap-2 mb-2 px-1">
                <p className="text-gray-700 dark:text-gray-300 text-xs font-bold">{group.label}</p>
                <div className="flex-1 h-px bg-gray-100 dark:bg-gray-800" />
                <span className="bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                  {group.txns.length} txn{group.txns.length > 1 ? 's' : ''}
                </span>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm divide-y divide-gray-50 dark:divide-gray-700/50 transition-colors">
                {group.txns.map(tx => {
                  const Icon   = tx.icon
                  const status = STATUS_META[tx.status] || STATUS_META.Success
                  const SIcon  = status.icon
                  const isOpen = expandedTx === tx.id
                  return (
                    <div key={tx.id}>
                      <button
                        className="w-full flex items-center gap-3 pl-4 pr-3 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition text-left"
                        onClick={() => setExpandedTx(isOpen ? null : tx.id)}
                      >
                        {/* Category icon */}
                        <div className={`w-11 h-11 rounded-2xl ${tx.iconBg} flex items-center justify-center flex-shrink-0`}>
                          <Icon size={20} className={tx.iconColor} />
                        </div>

                        {/* Name + meta */}
                        <div className="flex-1 min-w-0">
                          <p className="text-gray-800 dark:text-gray-100 text-sm font-semibold truncate">{tx.name}</p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="text-gray-400 dark:text-gray-500 text-xs">{tx.time}</span>
                            <span className="text-gray-300 dark:text-gray-600 text-xs">·</span>
                            <span className="text-gray-400 dark:text-gray-500 text-xs truncate">{tx.category}</span>
                          </div>
                        </div>

                        {/* Amount + status */}
                        <div className="text-right flex-shrink-0 w-[100px]">
                          <p className={`text-sm font-bold whitespace-nowrap ${tx.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-gray-800 dark:text-gray-100'}`}>
                            {tx.type === 'credit' ? '+' : '-'}{fmt(tx.amount)}
                          </p>
                          <div className="flex items-center justify-end gap-1 mt-0.5">
                            <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                              tx.status === 'Success' ? 'bg-green-500' :
                              tx.status === 'Pending' ? 'bg-amber-500' : 'bg-red-500'}`}
                            />
                            <span className={`text-[10px] font-semibold whitespace-nowrap ${status.cls}`}>{status.label}</span>
                          </div>
                        </div>
                      </button>

                      {/* Expanded detail */}
                      {isOpen && (
                        <div
                          className="px-4 pb-4 pt-0 bg-gray-50 dark:bg-gray-700/30 border-t border-gray-100 dark:border-gray-700 text-xs space-y-2"
                          style={{ animation: 'splash-fade-up 0.2s ease both' }}
                        >
                          <div className="flex justify-between pt-3">
                            <span className="text-gray-400 dark:text-gray-500">Transaction ID</span>
                            <span className="text-gray-700 dark:text-gray-300 font-mono">{tx.id}</span>
                          </div>
                          {tx.upi && (
                            <div className="flex justify-between">
                              <span className="text-gray-400 dark:text-gray-500">UPI ID</span>
                              <span className="text-gray-700 dark:text-gray-300 font-mono">{tx.upi}</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span className="text-gray-400 dark:text-gray-500">Date & Time</span>
                            <span className="text-gray-700 dark:text-gray-300">{group.label}, {tx.time}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400 dark:text-gray-500">Category</span>
                            <span className="text-gray-700 dark:text-gray-300">{tx.category}</span>
                          </div>
                          <div className="flex gap-2 pt-2">
                            <button className="flex-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-semibold py-2 rounded-xl flex items-center justify-center gap-1.5">
                              <ArrowUpRight size={14} />
                              Repeat
                            </button>
                            <button className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-semibold py-2 rounded-xl">
                              Download Receipt
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {showFilter && (
        <FilterSheet
          filters={filters}
          onApply={setFilters}
          onClose={() => setShowFilter(false)}
        />
      )}
    </div>
  )
}
