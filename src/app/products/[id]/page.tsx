'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface Product {
  id: number
  title: string
  price: number
  description: string
  image: string
  category: string
  images?: string[] // para varias imágenes
}

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [mainImage, setMainImage] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    async function fetchProduct() {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`)
      const data: Product = await res.json()
      // simulamos varias imágenes para la galería
      data.images = [data.image, data.image, data.image]
      setProduct(data)
      setMainImage(data.image)
    }
    fetchProduct()
  }, [id])

  if (!product) return <p className="p-8 text-center">Cargando producto...</p>

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 p-6 md:p-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* IMÁGENES */}
          <div>
            <div className="relative h-96 w-full overflow-hidden rounded-lg border">
              <img
                src={mainImage!}
                alt={product.title}
                className="h-full w-full object-contain transition-transform duration-300 hover:scale-110"
              />
            </div>

            {/* Miniaturas */}
            <div className="mt-4 flex gap-4">
              {product.images?.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`h-20 w-20 rounded border p-1 ${
                    mainImage === img ? 'border-blue-500' : 'border-gray-300'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* DETALLES */}
          <div className="flex flex-col justify-center">
            <h1 className="mb-2 text-3xl font-bold">{product.title}</h1>
            <p className="mb-4 text-sm text-gray-500 uppercase">{product.category}</p>
            <p className="mb-6 text-gray-700">{product.description}</p>
            <p className="mb-6 text-3xl font-bold text-blue-600">${product.price}</p>

            <button className="w-full rounded-md bg-yellow-500 py-3 font-semibold shadow hover:bg-yellow-600 md:w-1/2">
              Añadir al carrito
            </button>

            {/* Espacio para info adicional */}
            <div className="mt-6 text-sm text-gray-500">
              <p>Envío rápido disponible</p>
              <p>Política de devoluciones de 30 días</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}