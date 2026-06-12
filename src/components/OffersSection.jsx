import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { api } from '../services/api'

const FALLBACK = [
  { id: 'ofr_001', title: '10% Cashback on UPI',    description: 'On all UPI payments above ₹500.', badge: 'HOT', gradient: 'from-blue-600 to-purple-600' },
  { id: 'ofr_002', title: '₹200 Off on Flights',    description: 'Book domestic flights & save ₹200.', badge: 'NEW', gradient: 'from-orange-500 to-pink-600' },
  { id: 'ofr_003', title: '₹200 Off on Recharge',   description: 'Min recharge ₹399 with promo PAYZ200.', badge: 'HOT', gradient: 'from-green-500 to-teal-600' },
]

export default function OffersSection() {
  const [offers,  setOffers]  = useState(FALLBACK)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    api.get('/offers')
      .then(res => { if (res.data.offers?.length) setOffers(res.data.offers) })
      .catch(() => {})
  }, [])

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % offers.length), 3500)
    return () => clearInterval(t)
  }, [offers.length])

  const offer = offers[current]

  return (
    <div className="px-4 mt-5">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-gray-900 dark:text-white font-bold text-base">✨ Offers & Rewards</h2>
        <button className="text-blue-500 text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">View All</button>
      </div>

      <div className="relative overflow-hidden rounded-2xl">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {offers.map(o => (
            <div
              key={o.id}
              className={`min-w-full bg-gradient-to-r ${o.gradient} p-5 rounded-2xl`}
            >
              {o.badge && (
                <span className="bg-white/20 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {o.badge}
                </span>
              )}
              <h3 className="text-white text-xl font-bold mt-2">{o.title}</h3>
              <p className="text-white/80 text-sm mt-1">{o.description}</p>
              <button className="mt-4 bg-white/25 hover:bg-white/35 active:scale-95 transition-all text-white text-xs font-bold px-5 py-2 rounded-full">
                Claim Now →
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() => setCurrent(c => (c - 1 + offers.length) % offers.length)}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/30 rounded-full p-1"
        >
          <ChevronLeft size={16} className="text-white" />
        </button>
        <button
          onClick={() => setCurrent(c => (c + 1) % offers.length)}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/30 rounded-full p-1"
        >
          <ChevronRight size={16} className="text-white" />
        </button>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {offers.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all ${i === current ? 'w-4 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
