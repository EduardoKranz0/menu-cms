import { Link, useLocation } from "react-router-dom"

export function Header() {
  const { pathname } = useLocation()

  return (
    <header className="border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-bold text-gray-800">Menu CMS</h1>

        <nav className="flex items-center gap-4">
          <Link
            to="/products"
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname.startsWith("/products")
                ? "bg-gray-900 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Produtos
          </Link>

          <Link
            to="/categories"
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname.startsWith("/categories")
                ? "bg-gray-900 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Categorias
          </Link>

          <Link
            to="/spots"
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname === "/spots"
                ? "bg-gray-900 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Mesas
          </Link>

          <Link
            to="/guest-checks"
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              pathname === "/guest-checks"
                ? "bg-gray-900 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Comandas
          </Link>
        </nav>
      </div>
    </header>
  )
}