'use client'
import Image from 'next/image'
import React from 'react'

type Product = {
  src: string
  name: string
  price: string
  link: string
}

type Props = {
  title: string
  subtitle?: string
  image: string // banner
  product?: Product
}

const BannerCard: React.FC<Props> = ({ title, subtitle, image, product }) => {
  return (
    <article className="flex w-full items-center gap-0 overflow-hidden rounded-lg bg-gray-100 shadow-sm md:flex-col md:items-stretch">
      <div className="flex-1 p-4">
        {subtitle && <p className="text-xs text-gray-500 uppercase">{subtitle}</p>}
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-3 text-sm text-gray-600">Shop Now →</p>

        {product && (
          <div className="mt-2">
            <div className="relative h-28 w-36 md:h-36 md:w-full">
              {/* Banner como fondo de la imagen del producto */}
              <Image src={image} alt="Banner de fondo" fill className="rounded-md object-cover" />

              {/* Imagen del producto encima */}
              <Image src={product.src} alt={product.name} fill className="object-contain p-3" />
            </div>
            <p>{product.name}</p>
            <p>${product.price}</p>
          </div>
        )}
      </div>
    </article>
  )
}

export default BannerCard
