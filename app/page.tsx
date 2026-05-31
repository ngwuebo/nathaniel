import Hero from '../components/Hero'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <section className="container mx-auto px-4 py-12">
        <Hero />
      </section>
      <Footer />
    </>
  )
}
