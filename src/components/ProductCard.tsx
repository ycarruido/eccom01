interface ProductProps {
  product: {
    id: number
    name: string
    price: number
    image: string
  }
}

export default function ProductCard({ product }: ProductProps) {
  return (
    <div className="rounded-lg border p-4 shadow transition hover:shadow-lg">
      <img src={product.image} alt={product.name} className="mb-4 h-48 w-full object-contain" />
      <h4 className="mb-2 text-lg font-semibold">{product.name}</h4>
      <p className="font-bold text-blue-600">${product.price}</p>
    </div>
  )
}
