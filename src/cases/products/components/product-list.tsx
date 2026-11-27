import { useState } from "react";
import { useDeleteProduct, useProducts } from "../hooks/use-product";
import type { ProductDTO } from "../dtos/product-dto";
import { ProductCard } from "./product-card";

type ProductListProps = {
  categoryId?: string;
  onEditProduct?: (product: ProductDTO) => void;
  onFeedback?: (message: string) => void;
};

export function ProductList({
  categoryId,
  onEditProduct,
  onFeedback,
}: ProductListProps) {
  const { data: products = [], isLoading, isError } = useProducts(categoryId);
  const deleteProduct = useDeleteProduct();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(product: ProductDTO) {
    if (!product.id) return;

    setDeletingId(product.id);
    try {
      await deleteProduct.mutateAsync(product.id);
      onFeedback?.(`Produto "${product.name}" excluído com sucesso!`);
    } catch {
      onFeedback?.("Erro ao excluir o produto. Verifique a API.");
    } finally {
      setDeletingId(null);
    }
  }

  if (isLoading) {
    return (
      <div className="py-8 text-center text-muted-foreground">
        Carregando produtos...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-8 text-center text-red-600">
        Não foi possível carregar os produtos da API.
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-8 text-center text-muted-foreground">
        Nenhum produto encontrado nesta categoria.
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <li key={product.id ?? `${product.name}-${index}`} className="min-w-0">
          <ProductCard
            product={product}
            onEdit={onEditProduct}
            onDelete={handleDelete}
            isDeleting={deletingId === product.id}
          />
        </li>
      ))}
    </ul>
  );
}