import { useState } from 'react'
import { ShoppingBag, Plane, Train, Bus, Hotel, Film, Utensils, Heart, Car, GraduationCap, Gamepad2, Gift } from 'lucide-react'

const allItems = [
  { icon: Plane,        label: 'Flights',    cat: 'travel',        bg: 'bg-blue-500',   ring: 'bg-blue-100   dark:bg-blue-900/40' },
  { icon: Train,        label: 'Trains',     cat: 'travel',        bg: 'bg-purple-500', ring: 'bg-purple-100 dark:bg-purple-900/40' },
  { icon: Bus,          label: 'Bus',        cat: 'travel',        bg: 'bg-amber-500',  ring: 'bg-amber-100  dark:bg-amber-900/40' },
  { icon: Hotel,        label: 'Hotels',     cat: 'travel',        bg: 'bg-emerald-500',ring: 'bg-emerald-100 dark:bg-emerald-900/40' },
  { icon: Film,         label: 'Movies',     cat: 'entertainment', bg: 'bg-red-500',    ring: 'bg-red-100    dark:bg-red-900/40' },
  { icon: Gamepad2,     label: 'Games',      cat: 'entertainment', bg: 'bg-indigo-500', ring: 'bg-indigo-100 dark:bg-indigo-900/40' },
  { icon: Gift,         label: 'Gift Cards', cat: 'entertainment', bg: 'bg-pink-500',   ring: 'bg-pink-100   dark:bg-pink-900/40' },
  { icon: Utensils,     label: 'Food',       cat: 'entertainment', bg: 'bg-orange-500', ring: 'bg-orange-100 dark:bg-orange-900/40' },
  { icon: ShoppingBag,  label: 'Shopping',   cat: 'more',          bg: 'bg-sky-500',    ring: 'bg-sky-100    dark:bg-sky-900/40' },
  { icon: Heart,        label: 'Insurance',  cat: 'more',          bg: 'bg-rose-500',   ring: 'bg-rose-100   dark:bg-rose-900/40' },
  { icon: Car,          label: 'FASTag',     cat: 'more',          bg: 'bg-stone-400',  ring: 'bg-stone-100  dark:bg-stone-800' },
  { icon: GraduationCap,label: 'Education',  cat: 'more',          bg: 'bg-teal-500',   ring: 'bg-teal-100   dark:bg-teal-900/40' },
]

const tabs = [
  { id: 'all',          label: '✦ All' },
  { id: 'travel',       label: '✈ Travel' },
  { id: 'entertainment',label: '🎬 Fun' },
  { id: 'more',         label: '⊕ More' },
]

export default function ServicesGrid() {
  const [active, setActive] = useState('all')
  const items = active === 'all' ? allItems : allItems.filter(it => it.cat === active)

  return (
    <div className="px-4 mt-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-gray-900 dark:text-white font-bold text-base">Services</h2>
      </div>

      {/* Category tab pills */}
      <div className="flex gap-2 mb-4">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 active:scale-95 ${
              active === t.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Icon grid */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 transition-colors">
        <div className="grid grid-cols-4 gap-y-5">
          {items.map(({ icon: Icon, label, bg, ring }, i) => (
            <button
              key={label}
              className="flex flex-col items-center gap-2 group animate-item-in active:scale-90 transition-transform duration-100"
              style={{ animationDelay: `${i * 35}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl ${ring} flex items-center justify-center group-hover:scale-110 group-active:scale-90 transition-transform duration-150`}>
                <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center shadow-sm`}>
                  <Icon size={20} className="text-white" />
                </div>
              </div>
              <span className="text-gray-600 dark:text-gray-400 text-[11px] font-medium text-center leading-tight">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
