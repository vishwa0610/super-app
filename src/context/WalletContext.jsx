import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { api } from '../services/api'
import { useAuth } from './AuthContext'

const WalletContext = createContext()

export function WalletProvider({ children }) {
  const { authState } = useAuth()
  const [wallet,       setWallet]       = useState(null)
  const [bankAccounts, setBankAccounts] = useState([])
  const [savedCards,   setSavedCards]   = useState([])
  const [stats,        setStats]        = useState(null)
  const [loading,      setLoading]      = useState(false)

  const load = useCallback(async () => {
    if (authState !== 'app') return
    setLoading(true)
    try {
      const [walletRes, statsRes] = await Promise.all([
        api.get('/wallet'),
        api.get('/transactions/stats'),
      ])
      setWallet(walletRes.data.wallet)
      setBankAccounts(walletRes.data.bankAccounts)
      setSavedCards(walletRes.data.savedCards)
      setStats(statsRes.data)
    } catch (e) {
      console.error('wallet load', e)
    } finally {
      setLoading(false)
    }
  }, [authState])

  useEffect(() => { load() }, [load])

  const addMoney = async (amount) => {
    const res = await api.post('/wallet/add-money', { amount })
    setWallet(w => ({ ...w, balance: res.data.balance }))
  }

  return (
    <WalletContext.Provider value={{ wallet, bankAccounts, savedCards, stats, loading, reload: load, addMoney }}>
      {children}
    </WalletContext.Provider>
  )
}

export const useWallet = () => useContext(WalletContext)
