import TestimonialCarousel from '../../components/TestimonialCarousel'

export default function TestimonialsPage(){
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6">Testimonials</h2>
      <TestimonialCarousel />
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-borderGray rounded p-4 bg-white">
          <h4 className="font-semibold">Alice — Acme</h4>
          <p className="text-sm text-muted">Fantastic work — 5/5. Delivered faster than expected.</p>
        </div>
        <div className="border border-borderGray rounded p-4 bg-white">
          <h4 className="font-semibold">Bob — Startup Co</h4>
          <p className="text-sm text-muted">Helped us scale our product and refactor critical paths.</p>
        </div>
      </div>
    </section>
  )
}
