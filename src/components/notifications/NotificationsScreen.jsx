import { useState, useMemo } from 'react'
import { ArrowLeft, CheckCheck, Trash2, X, BellOff } from 'lucide-react'
import { useNotifications } from '../../context/NotificationContext'
import { NOTIF_CATEGORIES } from '../../data/notificationsData'

const GROUP_ORDER = ['Today', 'Yesterday', 'This Week', 'Earlier']

export default function NotificationsScreen({ onBack }) {
  const { notifications, unreadCount, markRead, markAllRead, dismiss, clearRead } = useNotifications()
  const [activeTab, setActiveTab] = useState('All')

  const filtered = useMemo(() =>
    activeTab === 'All'
      ? notifications
      : notifications.filter(n => n.category === activeTab),
    [notifications, activeTab]
  )

  const grouped = useMemo(() => {
    const map = {}
    filtered.forEach(n => {
      if (!map[n.group]) map[n.group] = []
      map[n.group].push(n)
    })
    return GROUP_ORDER.filter(g => map[g]).map(g => ({ group: g, items: map[g] }))
  }, [filtered])

  const filteredUnread = filtered.filter(n => !n.read).length
  const hasReadItems   = filtered.some(n => n.read)

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 transition-colors">

      {/* ── Header ── */}
      <div className="sticky top-0 z-40 bg-blue-600">
        <div className="flex items-center justify-between px-4 pt-12 pb-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            >
              <ArrowLeft size={18} className="text-white" />
            </button>
            <div>
              <h1 className="text-white font-bold text-lg leading-tight">Notifications</h1>
              {filteredUnread > 0 && (
                <p className="text-blue-200 text-xs">{filteredUnread} unread</p>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 transition rounded-full px-3 py-1.5"
            >
              <CheckCheck size={14} className="text-white" />
              <span className="text-white text-xs font-medium">Mark all read</span>
            </button>
          )}
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto scrollbar-hide">
          {NOTIF_CATEGORIES.map(cat => {
            const count = cat === 'All'
              ? unreadCount
              : notifications.filter(n => n.category === cat && !n.read).length
            return (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition
                  ${activeTab === cat
                    ? 'bg-white text-blue-600'
                    : 'bg-white/15 text-white/80 hover:bg-white/25'}`}
              >
                {cat}
                {count > 0 && (
                  <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full
                    ${activeTab === cat ? 'bg-blue-600 text-white' : 'bg-red-400 text-white'}`}>
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="px-4 pt-4 pb-6 space-y-4">

        {/* Empty state */}
        {grouped.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
              <BellOff size={28} className="text-gray-400 dark:text-gray-500" />
            </div>
            <p className="text-gray-600 dark:text-gray-400 font-semibold">No notifications</p>
            <p className="text-gray-400 dark:text-gray-500 text-sm text-center">
              {activeTab !== 'All' ? `No ${activeTab.toLowerCase()} notifications yet.` : "You're all caught up!"}
            </p>
            {activeTab !== 'All' && (
              <button onClick={() => setActiveTab('All')} className="text-blue-600 dark:text-blue-400 text-sm font-semibold">
                View all notifications
              </button>
            )}
          </div>
        )}

        {grouped.map(({ group, items }) => (
          <div key={group}>
            {/* Group header */}
            <div className="flex items-center gap-3 mb-2 px-1">
              <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold">{group}</p>
              <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
              <p className="text-gray-400 dark:text-gray-600 text-xs">
                {items.filter(i => !i.read).length > 0
                  ? `${items.filter(i => !i.read).length} unread`
                  : `${items.length} read`}
              </p>
            </div>

            {/* Notification cards */}
            <div className="space-y-2">
              {items.map(notif => {
                const Icon = notif.icon
                return (
                  <div
                    key={notif.id}
                    className={`relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm transition-colors
                      ${!notif.read ? 'border-l-4 border-blue-500' : ''}`}
                  >
                    {/* Unread shimmer bg */}
                    {!notif.read && (
                      <div className="absolute inset-0 bg-blue-50/50 dark:bg-blue-900/10 pointer-events-none" />
                    )}

                    <div className="relative flex gap-3 p-4">
                      {/* Icon */}
                      <div className={`w-10 h-10 rounded-full ${notif.iconBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <Icon size={18} className={notif.iconColor} />
                      </div>

                      {/* Body */}
                      <div className="flex-1 min-w-0 pr-6">
                        <div className="flex items-start justify-between gap-2">
                          <p className={`text-sm leading-snug ${notif.read ? 'text-gray-700 dark:text-gray-300 font-medium' : 'text-gray-900 dark:text-gray-100 font-bold'}`}>
                            {notif.title}
                          </p>
                          <span className="text-gray-400 dark:text-gray-500 text-xs flex-shrink-0">{notif.time}</span>
                        </div>
                        <p className="text-gray-500 dark:text-gray-400 text-xs mt-1 leading-relaxed line-clamp-2">
                          {notif.body}
                        </p>
                        {notif.action && (
                          <button
                            onClick={() => markRead(notif.id)}
                            className={`mt-2.5 text-xs font-semibold ${notif.action.color}`}
                          >
                            {notif.action.label} →
                          </button>
                        )}
                      </div>

                      {/* Dismiss */}
                      <button
                        onClick={() => dismiss(notif.id)}
                        className="absolute top-3 right-3 w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center transition opacity-60 hover:opacity-100"
                      >
                        <X size={12} className="text-gray-500 dark:text-gray-400" />
                      </button>

                      {/* Unread dot */}
                      {!notif.read && (
                        <button
                          onClick={() => markRead(notif.id)}
                          className="absolute bottom-3 right-3 w-2 h-2 bg-blue-500 rounded-full"
                          title="Mark as read"
                        />
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {/* Clear read */}
        {hasReadItems && notifications.some(n => n.read) && (
          <button
            onClick={clearRead}
            className="w-full flex items-center justify-center gap-2 py-3 text-red-500 dark:text-red-400 text-sm font-medium hover:text-red-600 transition"
          >
            <Trash2 size={15} />
            Clear read notifications
          </button>
        )}
      </div>
    </div>
  )
}
