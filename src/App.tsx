import { Navigate, Route, Routes } from "react-router-dom"
import { AppLayout } from "./components/layout/app-layout"
import { ProductsPage } from "./pages/products/product-page"
import { GuestChecksPage } from "./pages/guest-check-page"
import { CategoriesPage } from "./pages/categories-page"
import { SpotsPage } from "./cases/spots/pages/spots-page"

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="products" replace />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="spots" element={<SpotsPage />} />
        <Route path="guest-checks" element={<GuestChecksPage />} />
      </Route>
    </Routes>
  )
}

export default App