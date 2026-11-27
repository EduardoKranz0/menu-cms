import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { useCategories } from "@/cases/categories/hooks/use-category";
import { ProductList } from "@/cases/products/components/product-list";
import type { ProductDTO } from "@/cases/products/dtos/product-dto";
import {
  useCreateProduct,
  useUpdateProduct,
} from "@/cases/products/hooks/use-product";

type ProductWithCategory = ProductDTO & {
  category?: { id?: string };
};

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategoryFilter = searchParams.get("categoryId") ?? "";

  const [editingProduct, setEditingProduct] = useState<ProductDTO | null>(null);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [picture, setPicture] = useState("");
  const [description, setDescription] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const { data: categories = [], isLoading: isLoadingCategories } = useCategories();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const isSubmitting = createProduct.isPending || updateProduct.isPending;

  function resetForm() {
    setEditingProduct(null);
    setName("");
    setPrice("");
    setCategoryId("");
    setPicture("");
    setDescription("");
  }

  function handleStartEdit(product: ProductDTO) {
    const productWithCategory = product as ProductWithCategory;

    setEditingProduct(product);
    setName(product.name);
    setPrice(String(product.price));
    setCategoryId(product.categoryId ?? productWithCategory.category?.id ?? "");
    setPicture(product.picture ?? "");
    setDescription(product.description ?? "");
    setFeedback(null);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCancelEdit() {
    resetForm();
    setFeedback(null);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const trimmedName = name.trim();
    const numericPrice = Number(price.replace(",", "."));
    const trimmedPicture = picture.trim();
    const trimmedDescription = description.trim();

    if (!trimmedName) {
      setFeedback("Informe o nome do produto antes de salvar.");
      return;
    }

    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setFeedback("Informe um preço válido maior que zero.");
      return;
    }

    if (!categoryId) {
      setFeedback("Selecione uma categoria para o produto.");
      return;
    }

    setFeedback(null);

    const payload: Omit<ProductDTO, "id"> = {
      name: trimmedName,
      price: numericPrice,
      categoryId,
      picture: trimmedPicture,
      ...(trimmedDescription ? { description: trimmedDescription } : {}),
    };

    try {
      if (editingProduct?.id) {
        await updateProduct.mutateAsync({
          id: editingProduct.id,
          data: payload,
        });
        setFeedback("Produto atualizado com sucesso!");
      } else {
        await createProduct.mutateAsync(payload);
        setFeedback("Produto cadastrado com sucesso!");
      }

      resetForm();
    } catch {
      setFeedback("Erro ao salvar o produto. Verifique a API.");
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold">Produtos</h1>
          <p className="text-sm text-muted-foreground">
            Gerencie os produtos do cardápio e filtre por categoria.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="category-filter" className="text-sm font-medium">
            Filtrar categoria:
          </label>
          <select
            id="category-filter"
            value={selectedCategoryFilter}
            onChange={(e) => {
              const nextCategoryId = e.target.value;
              if (nextCategoryId) {
                setSearchParams({ categoryId: nextCategoryId });
              } else {
                setSearchParams({});
              }
            }}
            className="rounded border bg-background px-3 py-2 text-sm"
          >
            <option value="">Todas as categorias</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 rounded-xl border p-4 md:grid-cols-2 lg:grid-cols-3"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="product-name" className="text-xs font-medium">
            Nome do produto *
          </label>
          <input
            id="product-name"
            type="text"
            placeholder="Ex.: X-Burger Artesanal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded border px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="product-price" className="text-xs font-medium">
            Preço (R$) *
          </label>
          <input
            id="product-price"
            type="text"
            inputMode="decimal"
            placeholder="Ex.: 28.90"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="rounded border px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="product-category" className="text-xs font-medium">
            Categoria *
          </label>
          <select
            id="product-category"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            disabled={isLoadingCategories}
            className="rounded border bg-background px-3 py-2 text-sm"
          >
            <option value="">
              {isLoadingCategories ? "Carregando..." : "Selecione uma categoria"}
            </option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="product-picture" className="text-xs font-medium">
            URL da imagem
          </label>
          <input
            id="product-picture"
            type="text"
            placeholder="https://... ou /uploads/..."
            value={picture}
            onChange={(e) => setPicture(e.target.value)}
            className="rounded border px-3 py-2 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1 md:col-span-2">
          <label htmlFor="product-description" className="text-xs font-medium">
            Descrição (opcional)
          </label>
          <input
            id="product-description"
            type="text"
            placeholder="Ingredientes ou detalhes do prato"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="rounded border px-3 py-2 text-sm"
          />
        </div>

        <div className="flex items-center gap-2 md:col-span-2 lg:col-span-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {isSubmitting
              ? "Salvando..."
              : editingProduct
                ? "Salvar alteração"
                : "Cadastrar produto"}
          </button>

          {editingProduct && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="rounded border px-4 py-2 text-sm"
            >
              Cancelar edição
            </button>
          )}
        </div>
      </form>

      {feedback && (
        <p className="text-sm font-medium" role="status">
          {feedback}
        </p>
      )}

      <ProductList
        categoryId={selectedCategoryFilter || undefined}
        onEditProduct={handleStartEdit}
        onFeedback={setFeedback}
      />
    </div>
  );
}