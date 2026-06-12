import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { api } from '../services/api'
import { useAuth } from './AuthContext'

const NotificationContext = createContext()

export function NotificationProvider({ children }) {
  const { authState } = useAuth()
  const [notifications, setNotifications] = useState([])

  const load = useCallback(async () => {
    if (authState !== 'app') return
    try {
      const res = await api.get('/notifications')
      setNotifications(res.data.notifications)
    } catch {}
  }, [authState])

  useEffect(() => { load() }, [load])

  const unreadCount = notifications.filter(n => !n.read).length

  const markRead = async (id) => {
    setNotifications(ns => ns.map(n => n.id === id ? { ...n, read: true } : n))
    try { await api.patch(`/notifications/${id}/read`) } catch {}
  }

  const markAllRead = async () => {
    setNotifications(ns => ns.map(n => ({ ...n, read: true })))
    try { await api.patch('/notifications/read-all') } catch {}
  }

  const dismiss = async (id) => {
    setNotifications(ns => ns.filter(n => n.id !== id))
    try { await api.delete(`/notifications/${id}`) } catch {}
  }

  const clearRead = async () => {
    setNotifications(ns => ns.filter(n => !n.read))
    try { await api.delete('/notifications/read') } catch {}
  }

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markRead, markAllRead, dismiss, clearRead }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotifications = () => useContext(NotificationContext)
