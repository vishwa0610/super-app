import { useState } from 'react'
import { X, Check } from 'lucide-react'
import { CATEGORIES } from '../../data/transactions'

const TYPE_OPTIONS     = [
  { id: 'all',    label: 'All' },
  { id: 'credit', label: 'Money In' },
  { id: 'debit',  label: 'Money Out' },
]
const DATE_OPTIONS = [
  { id: 'week',  label: 'This Week' },
  { id: 'month', label: 'This Month' },
  { id: 'last',  label: 'Last Month' },
  { id: 'all',   label: 'All Time' },
]

export default function FilterSheet({ filters, onApply, onClose }) {
  const [draft, setDraft] = useState({ ...filters })

  const toggleCat = (cat) =>
    setDraft(d => ({
      ...d,
      categories: d.categories.includes(cat)
        ? d.categories.filter(c => c !== cat)
        : [...d.categories, cat],
    }))

  const reset = () => setDraft({ type: 'all', dateRange: 'all', categories: [] })

  const activeCount =
    (draft.type !== 'all' ? 1 : 0) +
    (draft.dateRange !== 'all' ? 1 : 0) +
    draft.categories.length

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div
        className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-t-3xl shadow-2xl transition-colors"
        style={{ animation: 'splash-fade-up 0.3s ease both' }}
      >
        {/* Handle */}
        <div className="w-10 h-1 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mt-3 mb-1" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <div>
            <h2 className="text-gray-800 dark:text-gray-100 font-bold text-base">Filters</h2>
            {activeCount > 0 && (
              <p className="text-blue-600 dark:text-blue-400 text-xs">{activeCount} active</p>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={reset} className="text-gray-400 dark:text-gray-500 text-sm font-medium hover:text-red-500 transition">
              Reset
            </button>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
              <X size={16} className="text-gray-500 dark:text-gray-400" />
            </button>
          </div>
        </div>

        <div className="px-6 py-5 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Transaction type */}
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Transaction Type</p>
            <div className="flex gap-2">
              {TYPE_OPTIONS.map(o => (
                <button
                  key={o.id}
                  onClick={() => setDraft(d => ({ ...d, type: o.id }))}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition
                    ${draft.type === o.id
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300'}`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          {/* Date range */}
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Date Range</p>
            <div className="grid grid-cols-2 gap-2">
              {DATE_OPTIONS.map(o => (
                <button
                  key={o.id}
                  onClick={() => setDraft(d => ({ ...d, dateRange: o.id }))}
                  className={`py-2.5 rounded-xl text-sm font-medium border-2 transition flex items-center justify-between px-3
                    ${draft.dateRange === o.id
                      ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300'}`}
                >
                  {o.label}
                  {draft.dateRange === o.id && <Check size={14} className="text-blue-600 dark:text-blue-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Categories</p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => {
                const active = draft.categories.includes(cat)
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCat(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border-2 transition
                      ${active
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300'}`}
                  >
                    {active && '✓ '}{cat}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Apply */}
        <div className="px-6 pb-10 pt-3 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={() => { onApply(draft); onClose() }}
            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 dark:shadow-blue-900"
          >
            Apply Filters{activeCount > 0 ? ` (${activeCount})` : ''}
          </button>
        </div>
      </div>
    </div>
  )
}
