import CarouselProducts from './CarouselProducts'

export default function ProductList() {
  return (
    <main className="px-4">
      <CarouselProducts category="electronics" />
      <CarouselProducts category="jewelery" />
      <CarouselProducts category="men's clothing" />
      <CarouselProducts category="women's clothing" />
    </main>
  )
}
