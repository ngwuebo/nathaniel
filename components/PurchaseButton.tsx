"use client"
import { useState } from 'react'

type Props = {
  email?: string
  amount: number
  product?: string
}

export default function PurchaseButton({ email, amount, product }: Props){
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleBuy(){
    setLoading(true)
    setError(null)
    try{
      const res = await fetch('/api/paystack/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, amount, product })
      })
      const data = await res.json()
      if(!res.ok){
        setError(data?.error || 'Payment initialization failed')
        setLoading(false)
        return
      }
      // Redirect to Paystack payment page
      if(data.authorization_url){
        window.location.href = data.authorization_url
      } else {
        setError('Missing authorization URL')
        setLoading(false)
      }
    }catch(e:any){
      setError(e?.message ?? 'Network error')
      setLoading(false)
    }
  }

  return (
    <div>
      <button onClick={handleBuy} disabled={loading} className="bg-primary text-white px-3 py-1 rounded">
        {loading ? 'Redirecting…' : `Buy — $${amount}`}
      </button>
      {error && <div className="text-red-600 text-sm mt-2">{error}</div>}
    </div>
  )
}
