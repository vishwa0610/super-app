import { createContext, useContext, useState, useEffect } from 'react'
import { api, setToken, getToken } from '../services/api'

const AuthContext = createContext()
const onboardingSeen = () => localStorage.getItem('payz_onboarding') === 'done'

export function AuthProvider({ children }) {
  const [authState,       setAuthState]       = useState('splash')
  const [user,            setUser]            = useState(null)
  const [pendingPhone,    setPendingPhone]    = useState('')
  const [pendingOtpToken, setPendingOtpToken] = useState('')
  const [registeredName,  setRegisteredName]  = useState('')

  // Restore session from stored token
  useEffect(() => {
    if (!getToken()) return
    api.get('/auth/me')
      .then(res => { setUser(res.data.user); setAuthState('app') })
      .catch(() => {
        setToken(null)
        localStorage.removeItem('payz_refresh')
        setAuthState(onboardingSeen() ? 'login' : 'onboarding')
      })
  }, [])

  const finishSplash = () => setAuthState(onboardingSeen() ? 'login' : 'onboarding')

  const finishOnboarding = () => {
    localStorage.setItem('payz_onboarding', 'done')
    setAuthState('login')
  }

  const goToRegister = () => setAuthState('register')
  const goToLogin    = () => setAuthState('login')

  // Throws on error so callers can show messages
  const submitLogin = async (phone, password) => {
    const res = await api.post('/auth/login', { phone, password })
    setToken(res.data.accessToken)
    localStorage.setItem('payz_refresh', res.data.refreshToken)
    setUser(res.data.user)
    setAuthState('app')
  }

  const submitRegister = async (name, phone, password) => {
    await api.post('/auth/register', { name, phone, password })
    const otpRes = await api.post('/auth/send-otp', { phone })
    setRegisteredName(name)
    setPendingPhone(phone)
    setPendingOtpToken(otpRes.data.otpToken)
    setAuthState('otp')
  }

  const verifyOtp = async (otp) => {
    const res = await api.post('/auth/verify-otp', {
      phone: pendingPhone, otp, otpToken: pendingOtpToken,
    })
    setToken(res.data.accessToken)
    localStorage.setItem('payz_refresh', res.data.refreshToken)
    setUser(res.data.user)
    setAuthState('app')
  }

  const logout = async () => {
    const rt = localStorage.getItem('payz_refresh')
    try { await api.post('/auth/logout', { refreshToken: rt }) } catch {}
    setToken(null)
    localStorage.removeItem('payz_refresh')
    setUser(null)
    setAuthState('login')
  }

  return (
    <AuthContext.Provider value={{
      authState, user, pendingPhone, registeredName,
      finishSplash, finishOnboarding,
      goToRegister, goToLogin, submitLogin, submitRegister, verifyOtp, logout,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
