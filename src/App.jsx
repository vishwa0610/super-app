import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'
import { WalletProvider } from './context/WalletContext'
import Header from './components/Header'
import WalletCard from './components/WalletCard'
import QuickActions from './components/QuickActions'
import ServicesGrid from './components/ServicesGrid'
import RecentTransactions from './components/RecentTransactions'
import OffersSection from './components/OffersSection'
import BottomNav from './components/BottomNav'
import UpiPayFlow from './components/pay/UpiPayFlow'
import ProfileScreen from './components/ProfileScreen'
import WalletDashboard from './components/wallet/WalletDashboard'
import TransactionHistory from './components/history/TransactionHistory'
import NotificationsScreen from './components/notifications/NotificationsScreen'
import SplashScreen from './components/auth/SplashScreen'
import OnboardingScreen from './components/auth/OnboardingScreen'
import LoginScreen from './components/auth/LoginScreen'
import RegisterScreen from './components/auth/RegisterScreen'
import OtpScreen from './components/auth/OtpScreen'
import './index.css'

function AppShell() {
  const { authState } = useAuth()
  const [activeTab, setActiveTab] = useState('home')
  const [prevTab,   setPrevTab]   = useState('home')

  if (authState === 'splash')     return <SplashScreen />
  if (authState === 'onboarding') return <OnboardingScreen />
  if (authState === 'login')      return <LoginScreen />
  if (authState === 'register')   return <RegisterScreen />
  if (authState === 'otp')        return <OtpScreen />

  const openNotifications = () => { setPrevTab(activeTab); setActiveTab('notifications') }
  const closeNotifications = () => setActiveTab(prevTab)
  const isNotifications = activeTab === 'notifications'

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 flex justify-center transition-colors duration-300">
      <div className="w-full max-w-md bg-gray-100 dark:bg-gray-950 relative pb-20">

        <div key={isNotifications ? 'notifications' : activeTab} className="animate-tab-enter">
          {activeTab === 'home' && !isNotifications && (
            <>
              <Header onBellClick={openNotifications} />
              <div className="bg-white dark:bg-gray-900 rounded-t-[2rem] -mt-6 relative z-10 transition-colors" style={{ boxShadow: '0 -6px 24px rgba(0,0,0,0.12)' }}>
                <div className="flex justify-center pt-3 pb-0">
                  <div className="w-10 h-1 bg-gray-300 dark:bg-gray-600 rounded-full" />
                </div>
                <QuickActions />
                <ServicesGrid />
                <OffersSection />
                <RecentTransactions />
              </div>
            </>
          )}
          {activeTab === 'wallet'  && !isNotifications && <WalletDashboard />}
          {activeTab === 'history' && !isNotifications && <TransactionHistory />}
          {activeTab === 'pay'     && !isNotifications && <UpiPayFlow onDone={() => setActiveTab('home')} />}
          {activeTab === 'profile' && !isNotifications && <ProfileScreen />}
          {isNotifications && <NotificationsScreen onBack={closeNotifications} />}
        </div>

        {!isNotifications && (
          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        )}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <WalletProvider>
            <AppShell />
          </WalletProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
