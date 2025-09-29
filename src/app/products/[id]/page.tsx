'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { motion, AnimatePresence } from 'framer-motion'

interface Product {
  id: number
  title: string
  price: number
  description: string
  image: string
  category: string
  images?: string[]
}

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [mainImage, setMainImage] = useState<string | null>(null)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    async function fetchProduct() {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`)
      const data: Product = await res.json()
      data.images = [data.image, data.image, data.image]
      setProduct(data)
      setMainImage(data.image)
    }
    fetchProduct()
  }, [id])

  if (!product) return <p className="p-8 text-center">Cargando producto...</p>

  const sizes = ['S', 'M', 'L', 'XL']
  const colors = [
    { name: 'Negro', value: 'black', hex: '#000000' },
    { name: 'Azul', value: 'blue', hex: '#2563eb' },
    { name: 'Rojo', value: 'red', hex: '#dc2626' },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 p-6 md:p-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* IMÁGENES */}
          <div>
            <div
              className="relative h-96 w-full cursor-zoom-in overflow-hidden rounded-lg border"
              onClick={() => setZoomOpen(true)}
            >
              <img src={mainImage!} alt={product.title} className="h-full w-full object-contain" />
            </div>

            {/* Miniaturas */}
            <div className="mt-4 flex gap-3 overflow-x-auto">
              {product.images?.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`h-20 w-20 flex-shrink-0 rounded border p-1 ${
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
            <p className="mb-3 text-sm text-gray-500 uppercase">{product.category}</p>

            {/* Valoraciones */}
            <div className="mb-4 flex items-center gap-2">
              <span className="text-yellow-500">⭐⭐⭐⭐☆</span>
              <span className="text-sm text-gray-600">(124 reseñas)</span>
            </div>

            <p className="mb-6 text-gray-700">{product.description}</p>
            <p className="mb-6 text-3xl font-bold text-blue-600">${product.price}</p>

            {/* Selector de talla */}
            <div className="mb-6">
              <h3 className="mb-2 font-semibold">Talla:</h3>
              <div className="flex gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-md border px-4 py-2 text-sm font-medium ${
                      selectedSize === size
                        ? 'border-blue-600 bg-blue-50 text-blue-600'
                        : 'border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Selector de color */}
            <div className="mb-6">
              <h3 className="mb-2 font-semibold">Color:</h3>
              <div className="flex gap-3">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color.value)}
                    className={`h-10 w-10 rounded-full border-2 ${
                      selectedColor === color.value ? 'border-blue-600' : 'border-gray-300'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 rounded-md bg-yellow-500 py-3 font-semibold shadow hover:bg-yellow-600">
                Añadir al carrito
              </button>
              <button className="flex-1 rounded-md bg-blue-600 py-3 font-semibold text-white shadow hover:bg-blue-700">
                Comprar ahora
              </button>
            </div>

            <div className="mt-6 text-sm text-gray-500">
              <p>✅ Envío rápido disponible</p>
              <p>✅ Política de devoluciones de 30 días</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* MODAL ZOOM */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.img
              src={mainImage!}
              alt="Zoom"
              className="max-h-full max-w-full rounded-lg"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
