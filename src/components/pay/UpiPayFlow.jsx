import { useState, useRef } from 'react'
import PayEnterScreen   from './PayEnterScreen'
import PayReviewScreen  from './PayReviewScreen'
import UpiPinScreen     from './UpiPinScreen'
import PayResultScreen  from './PayResultScreen'
import { api } from '../../services/api'

function ProcessingScreen({ recipient, amount }) {
  const fmt = n => '₹' + Number(n).toLocaleString('en-IN')
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center gap-6 px-6">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping" style={{ animationDuration: '1.2s' }} />
        <div className="absolute inset-2 rounded-full bg-blue-500/15 animate-ping" style={{ animationDuration: '1.2s', animationDelay: '0.3s' }} />
        <div className="relative w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-900/60 animate-processing-pulse">
          <span className="text-white font-black text-4xl">P</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-white font-bold text-lg">Processing Payment…</p>
        <p className="text-gray-400 text-sm mt-1">Sending {fmt(amount)} to {recipient.name.split(' ')[0]}</p>
        <p className="text-gray-600 text-xs mt-3">Please do not press back or close the app</p>
      </div>
    </div>
  )
}

export default function UpiPayFlow({ onDone }) {
  const [step,        setStep]        = useState('enter')
  const [recipient,   setRecipient]   = useState(null)
  const [amount,      setAmount]      = useState('')
  const [note,        setNote]        = useState('')
  const [fromAccount, setFromAccount] = useState('wallet')
  const [succeeded,   setSucceeded]   = useState(false)
  const [pinError,    setPinError]    = useState('')

  const txnIdRef = useRef(null)

  const handleEnterProceed = ({ recipient: r, amount: a, note: n }) => {
    setRecipient(r); setAmount(a); setNote(n)
    setStep('review')
  }

  const handleReviewConfirm = async ({ fromAccount: fa }) => {
    setFromAccount(fa)
    setStep('pin')
    // Initiate payment to get a server-side txnId
    try {
      const res = await api.post('/pay/initiate', {
        recipientUpi: recipient.upi || recipient.name,
        amount: Number(amount),
        note,
        fromAccount: fa,
      })
      txnIdRef.current = res.data.txnId
    } catch (err) {
      // If initiate fails, pin screen will still show; confirm call will also fail gracefully
      console.error('initiate failed', err)
    }
  }

  const handlePinSuccess = async (pin) => {
    setStep('processing')
    try {
      await api.post('/pay/confirm', { txnId: txnIdRef.current, pin })
      setTimeout(() => { setSucceeded(true); setStep('result') }, 1500)
    } catch (err) {
      // Wrong PIN or other error → go back to pin with error
      const msg = err.message || 'Incorrect PIN'
      setStep('pin')
      setPinError(msg)
    }
  }

  const handleRetry = () => {
    setStep('enter')
    setRecipient(null); setAmount(''); setNote('')
    txnIdRef.current = null
    setPinError('')
  }

  return (
    <>
      {step === 'enter'      && <PayEnterScreen  onProceed={handleEnterProceed} />}
      {step === 'review'     && <PayReviewScreen recipient={recipient} amount={amount} note={note} onConfirm={handleReviewConfirm} onBack={() => setStep('enter')} />}
      {step === 'pin'        && (
        <UpiPinScreen
          recipient={recipient}
          amount={amount}
          onSuccess={handlePinSuccess}
          onBack={() => setStep('review')}
          externalError={pinError}
          onClearError={() => setPinError('')}
        />
      )}
      {step === 'processing' && <ProcessingScreen recipient={recipient} amount={amount} />}
      {step === 'result'     && <PayResultScreen success={succeeded} amount={amount} recipient={recipient} txnId={txnIdRef.current || 'TXN' + Date.now()} fromAccount={fromAccount} onDone={onDone} onRetry={handleRetry} />}
    </>
  )
}
