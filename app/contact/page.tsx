export default function ContactPage(){
  return (
    <section id="contact" className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Contact</h2>
        <p className="text-muted mb-6">Email me at <a href="mailto:hi@yourdomain.com" className="text-sky">hi@yourdomain.com</a> or use the form below.</p>

        <form className="grid grid-cols-1 gap-3">
          <input placeholder="Name" className="border border-borderGray rounded px-3 py-2" />
          <input placeholder="Email" className="border border-borderGray rounded px-3 py-2" />
          <textarea placeholder="Message" rows={6} className="border border-borderGray rounded px-3 py-2" />
          <div className="flex items-center justify-between">
            <button type="submit" className="bg-sky text-white px-4 py-2 rounded">Send Message</button>
            <div className="text-sm text-muted">Or reach me on <a href="#" className="text-sky">LinkedIn</a></div>
          </div>
        </form>
      </div>
    </section>
  )
}
