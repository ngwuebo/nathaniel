import { useState } from 'react'

type Testimonial = {
  id: string
  name: string
  company?: string
  quote: string
}

const sample: Testimonial[] = [
  { id: '1', name: 'Alice', company: 'Acme', quote: 'Fantastic work — 5/5.' },
  { id: '2', name: 'Bob', company: 'Startup Co', quote: 'Delivered on time and exceeded expectations.' }
]

export default function TestimonialCarousel(){
  const [i, setI] = useState(0)
  const t = sample[i]
  return (
    <div className="max-w-xl mx-auto text-center">
      <p className="italic text-muted">“{t.quote}”</p>
      <div className="mt-3 text-sm text-muted">— {t.name}{t.company ? `, ${t.company}` : ''}</div>
      <div className="flex justify-center gap-2 mt-4">
        {sample.map((s, idx) => (
          <button key={s.id} onClick={()=>setI(idx)} className={`w-2 h-2 rounded-full ${idx===i? 'bg-primary':'bg-borderGray'}`} aria-label={`Go to testimonial ${idx+1}`}></button>
        ))}
      </div>
    </div>
  )
}
