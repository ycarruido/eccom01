'use client'
import { useState } from 'react'

const categories = [
  { id: 1, name: 'Electronics', slug: '/category/electronics' },
  { id: 2, name: 'Fashion', slug: '/category/fashion' },
  { id: 3, name: 'Home & Garden', slug: '/category/home-garden' },
  { id: 4, name: 'Sports', slug: '/category/sports' },
  { id: 5, name: 'Toys', slug: '/category/toys' },
]

export default function Header() {
  const [openCat, setOpenCat] = useState(false)
  const [openLang, setOpenLang] = useState(false)
  const [lang, setLang] = useState<'EN' | 'ES'>('EN')

  return (
    <header className="relative z-50">
      {/* TOP BAR */}
      <div className="bg-gray-900 py-1 text-center text-xs text-white">
        🔥 Free Express Shipping on all orders!
      </div>

      {/* MAIN BAR */}
      <div className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 md:flex-row">
          {/* LEFT: LOGO */}
          <a href="/" className="flex w-full shrink-0 items-center gap-3 md:w-auto">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 font-bold text-white">
              tk
            </div>
            <span className="text-lg font-semibold">tiendask</span>
          </a>

          {/* CENTER: SEARCH */}
          <div
            className="relative w-full max-w-full md:max-w-xl"
            onMouseLeave={() => setOpenCat(false)}
          >
            <div className="flex items-center rounded-lg bg-gray-100 py-2 pr-2 pl-4">
              <input
                className="flex-1 bg-transparent text-sm outline-none"
                placeholder="Searching for..."
              />
              <button
                className="ml-3 flex items-center gap-1 text-sm text-gray-600"
                onClick={() => setOpenCat((p) => !p)}
              >
                <span>All Categories</span>
                <span className="text-xs">▾</span>
              </button>
            </div>

            {openCat && (
              <ul className="absolute top-full left-0 z-50 mt-1 w-full rounded-md border bg-white shadow-lg">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <a
                      href={cat.slug}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      {cat.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* RIGHT: IDIOMA + ICONOS */}
          <div
            className="flex w-full shrink-0 items-center justify-end gap-4 md:w-auto"
            onMouseLeave={() => setOpenLang(false)}
          >
            {/* Idioma con dropdown */}
            <div className="relative">
              <button className="text-sm text-gray-600" onClick={() => setOpenLang((p) => !p)}>
                {lang} ▾
              </button>
              {openLang && (
                <ul className="absolute right-0 z-50 mt-1 w-24 rounded-md border bg-white shadow-lg">
                  {['EN', 'ES'].map((l) => (
                    <li key={l}>
                      <button
                        onClick={() => {
                          setLang(l as 'EN' | 'ES')
                          setOpenLang(false)
                        }}
                        className="block w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {l}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button className="text-gray-600">🔍</button>
            <button className="text-gray-600">👤</button>
            <button className="relative">
              🛍️
              <span className="absolute -top-2 -right-2 rounded-full bg-black px-1 text-xs text-white">
                3
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
