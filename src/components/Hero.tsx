'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import BannerCard from './BannerCard'

// slides izquierdo
const heroSlides = [
  {
    id: 1,
    bg: '/images/hero-left-1.jpg',
    product: '/images/model-1.png',
    title: 'Women',
    subtitle: 'Lifestyle Collection',
    discount: '30% off',
    shipping: 'Get Free Shipping on orders over $99.00',
    cta: 'Shop Now',
  },
  {
    id: 2,
    bg: '/images/hero-left-2.jpg',
    product: '/images/model-2.png',
    title: 'Men',
    subtitle: 'New Collection',
    discount: '20% off',
    shipping: 'Free Shipping over $150.00',
    cta: 'Discover',
  },
]

// banners derecho ahora incluyen `product`
const heroBanners = [
  {
    id: 1,
    title: 'Summer Sale 20% Off',
    subtitle: 'New Arrivals',
    image: '/images/banner-top.jpg',
    product: {
      src: '/images/product-banner-1.png',
      name: 'Leather Sandal',
      price: '49.99',
      link: '/product/123',
    },
  },
  {
    id: 2,
    title: 'Desktops & Laptops',
    subtitle: 'Gaming 4K',
    image: '/images/banner-bottom.jpg',
    product: {
      src: '/images/product-banner-2.png',
      name: 'Gaming Headset',
      price: '129.99',
      link: '/product/456',
    },
  },
]

const Hero: React.FC = () => {
  const [idx, setIdx] = useState<number>(0)

  useEffect(() => {
    const it = setInterval(() => setIdx((p) => (p + 1) % heroSlides.length), 4500)
    return () => clearInterval(it)
  }, [])

  const current = heroSlides[idx]

  return (
    <section className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
      {/* LEFT */}
      <div className="relative overflow-hidden rounded-xl bg-white md:col-span-2">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === idx ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={slide.bg}
              alt={`Hero ${slide.id}`}
              fill
              className="object-cover"
              priority={i === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-transparent" />
          </div>
        ))}

        <div className="relative z-20 flex h-full max-w-5xl items-center px-8 py-12 md:py-20">
          <div className="flex w-full items-center">
            <div className="md:w-1/2">
              <p className="text-sm text-gray-500 uppercase">{current.subtitle}</p>
              <h2 className="mt-2 text-4xl leading-tight font-extrabold text-gray-900 md:text-5xl">
                {current.title}
              </h2>
              <p className="mt-4 text-lg text-gray-700">
                Sale up to <span className="font-semibold text-rose-500">{current.discount}</span>
              </p>
              <p className="mt-3 text-sm text-gray-500">{current.shipping}</p>
              <button className="mt-6 rounded-full bg-gray-900 px-5 py-2 text-white shadow">
                {current.cta}
              </button>
            </div>

            {/* producto dinámico del slide */}
            <div className="relative hidden md:block md:flex-1">
              <div className="absolute top-1/2 right-0 h-96 w-80 -translate-x-6 -translate-y-1/2 transform overflow-visible rounded-md">
                <Image
                  src={current.product}
                  alt="Producto destacado"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* dots */}
        <div className="absolute bottom-6 left-8 z-30 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-2 w-2 rounded-full ${i === idx ? 'bg-gray-800' : 'border bg-white/60'}`}
              aria-label={`ir a ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* RIGHT: banners con product */}
      <div className="flex flex-col gap-6">
        {heroBanners.map((banner) => (
          <div key={banner.id} className="overflow-hidden rounded-xl">
            <BannerCard
              title={banner.title}
              subtitle={banner.subtitle}
              image={banner.image}
              product={banner.product}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
export default Hero
