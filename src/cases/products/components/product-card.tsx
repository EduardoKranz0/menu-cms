import { useState } from "react";
import { formatCurrency } from "@/lib/format";
import type { ProductDTO } from "../dtos/product-dto";
import noProduct from "@/assets/no-product.svg";

type ProductCardProps = {
  product: ProductDTO;
  onEdit?: (product: ProductDTO) => void;
  onDelete?: (product: ProductDTO) => void;
  isDeleting?: boolean;
};

export function ProductCard({
  product,
  onEdit,
  onDelete,
  isDeleting = false,
}: ProductCardProps) {
  const [imgSrc, setImgSrc] = useState(product.picture || noProduct);

  function handleDeleteClick() {
    if (!onDelete) return;
    const confirmed = window.confirm(
      `Deseja realmente excluir o produto "${product.name}"?`
    );
    if (confirmed) {
      onDelete(product);
    }
  }

  return (
    <div
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border
      border-border/70 transition-colors hover:border-[#B86A2C]"
    >
      <div className="aspect-4/3 overflow-hidden bg-[#E8E1D6]">
        <img
          src={imgSrc}
          alt={product.name}
          onError={() => setImgSrc(noProduct)}
          className="size-full object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
        <h3
          className="font-menu text-lg font-semibold uppercase
          leading-tight tracking-tight"
        >
          {product.name}
        </h3>

        {product.description && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {product.description}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
          <span className="whitespace-nowrap font-menu text-base font-bold text-[#B86A2C] sm:text-lg">
            {formatCurrency(product.price)}
          </span>

          {(onEdit || onDelete) && (
            <div className="flex shrink-0 items-center gap-1.5">
              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(product)}
                  className="shrink-0 rounded border px-2 py-1 text-xs font-medium hover:bg-muted"
                >
                  Editar
                </button>
              )}

              {onDelete && (
                <button
                  type="button"
                  onClick={handleDeleteClick}
                  disabled={isDeleting || !product.id}
                  className="shrink-0 rounded border border-red-500 px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  {isDeleting ? "Excluindo..." : "Excluir"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}