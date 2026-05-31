export default function HirePage(){
  return (
    <section id="hire" className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Project Inquiry</h2>
        <p className="text-muted mb-6">Tell me about your project — I’ll reply within 48 hours.</p>

        <form action="/api/hire" method="post" encType="application/json" className="grid grid-cols-1 gap-3">
          <input name="name" placeholder="Name" required className="border border-borderGray rounded px-3 py-2" />
          <input name="company" placeholder="Company" className="border border-borderGray rounded px-3 py-2" />
          <input name="email" type="email" placeholder="Email" required className="border border-borderGray rounded px-3 py-2" />
          <input name="phone" placeholder="Phone" className="border border-borderGray rounded px-3 py-2" />
          <select name="projectType" className="border border-borderGray rounded px-3 py-2">
            <option>Business Website</option>
            <option>E-Commerce</option>
            <option>Booking Platform</option>
            <option>Custom Web App</option>
          </select>
          <input name="budget" placeholder="Budget (USD)" className="border border-borderGray rounded px-3 py-2" />
          <input name="timeline" placeholder="Timeline" className="border border-borderGray rounded px-3 py-2" />
          <textarea name="description" placeholder="Project description" rows={6} className="border border-borderGray rounded px-3 py-2" />
          <div className="flex items-center justify-between">
            <button type="submit" className="bg-sky text-white px-4 py-2 rounded">Submit Inquiry</button>
            <div className="text-sm text-muted">You will receive a confirmation email.</div>
          </div>
        </form>
      </div>
    </section>
  )
}
