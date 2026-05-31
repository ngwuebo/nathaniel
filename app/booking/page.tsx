export default function BookingPage(){
  const link = process.env.NEXT_PUBLIC_CALENDLY_LINK || ''
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6">Book a Consultation</h2>
      <p className="text-muted mb-6">Pick a time for a strategy session. You can also email for custom scheduling.</p>
      {link ? (
        <div style={{minHeight:400}}>
          <iframe src={link} style={{width:'100%', height: '600px', border:0}} title="Calendly" />
        </div>
      ) : (
        <div className="border border-borderGray rounded p-4 bg-white">No Calendly link configured. Set NEXT_PUBLIC_CALENDLY_LINK in your environment.</div>
      )}
    </section>
  )
}
