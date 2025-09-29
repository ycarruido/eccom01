export default function Footer() {
  return (
    <footer className="bg-[#131A22] py-6 text-xs text-gray-300">
      <div className="container mx-auto flex flex-col items-center space-y-2 px-4">
        {/* Links */}
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#" className="hover:underline">
            Condiciones de uso
          </a>
          <a href="#" className="hover:underline">
            Aviso de privacidad
          </a>
          <a href="#" className="hover:underline">
            Política de datos
          </a>
          <a href="#" className="hover:underline">
            Tus opciones de privacidad
          </a>
        </div>

        {/* Copy */}
        <p className="mt-2 text-center text-gray-400">
          © {new Date().getFullYear()} Tienda Elegante, Inc. o sus afiliados
        </p>
      </div>
    </footer>
  )
}
