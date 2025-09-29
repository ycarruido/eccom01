import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProductList from '@/components/ProductList'
import Footer from '@/components/Footer'

import Features from '../components/Features'

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Features />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <ProductList />
      </main>
      <Footer />
    </>
  )
}
