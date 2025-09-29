'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

interface Product {
  id: number
  title: string
  price: number
  image: string
  category: string
}

interface CarouselProps {
  category: string
}

export default function CarouselProducts({ category }: CarouselProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/category/${category}`)
        const data = await res.json()
        setProducts(data)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [category])

  const scroll = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return
    const scrollAmount = 250 // lo que se desplaza por click
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  if (loading) return <p className="px-4">Cargando {category}...</p>

  return (
    <section className="relative my-10 px-8">
      <h3 className="mb-4 text-xl font-semibold capitalize">{category}</h3>

      {/* Botón Izquierdo */}
      <button
        onClick={() => scroll('left')}
        className="absolute top-1/2 left-0 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow hover:bg-gray-100"
      >
        ◀
      </button>

      {/* Contenedor scroll horizontal */}
      <div ref={carouselRef} className="flex gap-4 overflow-x-hidden scroll-smooth">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <div className="max-w-[200px] min-w-[200px] flex-shrink-0 cursor-pointer rounded-lg bg-white shadow transition hover:shadow-lg">
              <img
                src={product.image}
                alt={product.title}
                className="h-40 w-full object-contain p-2"
              />
              <div className="p-3">
                <h4 className="line-clamp-2 text-sm font-semibold">{product.title}</h4>
                <p className="font-bold text-blue-600">${product.price}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Botón Derecho */}
      <button
        onClick={() => scroll('right')}
        className="absolute top-1/2 right-0 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow hover:bg-gray-100"
      >
        ▶
      </button>
    </section>
  )
}
