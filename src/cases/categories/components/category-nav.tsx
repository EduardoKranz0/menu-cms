import { cn } from "cn"
import { useCategories } from "../hooks/use-category"
import { Utensils } from "lucide-react"
import { Link, useSearchParams } from "react-router-dom"

export function CategoryNav() {
    const [searchParams] = useSearchParams();
    const selectCategoryId = searchParams.get('categoryId');

    const { data: categories = [] } = useCategories();

    return (
        <nav className="w-full min-w-0">
            <ul className="overflow-hidden rounded-2xl border border-border/70 bg-transparent">
                <li className="relative">
                    <Link
                        to="/products"
                        className={cn(
                            'relative flex w-full min-w-0 items-center gap-3 px-4 py-4',
                            'font-menu text-base font-semibold uppercase tracking-tight',
                            'border-b border-b-border/60 transition-colors duration-200',
                            'hover:z-10 hover:text-[#B86A2C]',
                            !selectCategoryId
                                ? 'border-[#B86A2C] bg-primary/5 text-[#B86A2C]'
                                : 'text-foreground'
                        )}
                    >
                        <Utensils className="size-7 text-brand shrink-0" />
                        <span className="min-w-0 flex-1 truncate leading-tight">Todos</span>
                    </Link>
                </li>

                {categories.map((category) => {
                    const isSelected = String(selectCategoryId ?? "") === String(category.id);

                    return (
                        <li key={category.id} className="relative">
                            <Link
                                to={`/products?categoryId=${encodeURIComponent(String(category.id))}`}
                                className={cn(
                                    'relative flex w-full min-w-0 items-center gap-3 px-4 py-5',
                                    'font-menu text-base font-semibold uppercase tracking-tight',
                                    'border border-transparent transition-colors duration-200',
                                    'hover:z-10 hover:text-[#B86A2C]',
                                    isSelected
                                        ? ['border-[#B86A2C]', 'bg-primary/5', 'text-[#B86A2C]']
                                        : ['text-foreground', 'border-b-border/60']
                                )}
                            >
                                {category.icon ? (
                                    <img
                                        src={category.icon}
                                        alt={category.name}
                                        className="size-9 shrink-0"
                                    />
                                ) : (
                                    <Utensils className="size-9 text-brand shrink-0" />
                                )}
                                <span className="min-w-0 flex-1 truncate leading-tight">
                                    {category.name}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}