import { CategoryNav } from "@/cases/categories/components/category-nav"
import { Header } from "./header"
import { Outlet, useLocation } from "react-router-dom"

export function AppLayout() {
  const { pathname } = useLocation()
  const showCategoryNav = pathname.startsWith("/products") || pathname.startsWith("/categories")

  return (
    <>
      <Header />

      <div className="mx-auto flex w-full max-w-5xl gap-6 py-8 px-6">
        {showCategoryNav && (
          <aside className="flex w-64 flex-col">
            <CategoryNav />
          </aside>
        )}

        <main className="flex-1 border-t border-[#CFC7BA]/70 pt-6 pb-6">
          <Outlet />
        </main>
      </div>
    </>
  )
}