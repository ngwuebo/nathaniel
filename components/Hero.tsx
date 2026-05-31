import Link from 'next/link'

export default function Hero(){
  return (
    <div className="text-center max-w-3xl mx-auto">
      <img src="/profile.jpg" alt="Profile" className="w-32 h-32 rounded-full mx-auto mb-6 object-cover" />
      <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2">Nathaniel — Web Developer & Digital Consultant</h1>
      <p className="text-muted mb-6">Helping businesses build modern websites that attract customers, increase conversions, and grow revenue.</p>
      <div className="flex items-center justify-center gap-3">
        <Link href="/hire" className="bg-sky text-white px-4 py-2 rounded shadow">Hire Me</Link>
        <a href="#booking" className="border border-borderGray px-4 py-2 rounded">Book Consultation</a>
        <a href="#portfolio" className="text-muted underline">View Portfolio</a>
      </div>
    </div>
  )
}
