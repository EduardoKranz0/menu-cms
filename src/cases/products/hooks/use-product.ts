import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ProductDTO } from "../dtos/product-dto";
import { ProductService } from "../services/product-service";

const PRODUCTS_QUERY_KEY = ["products"];

export function useProducts(categoryId?: string) {
  return useQuery({
    queryKey: [...PRODUCTS_QUERY_KEY, categoryId ?? "all"],
    queryFn: () => ProductService.listAll(categoryId),
    select: (products) => {
      if (!categoryId) return products;

      return products.filter((product) => {
        const item = product as ProductDTO & {
          category?: { id?: string };
        };
        return item.categoryId === categoryId || item.category?.id === categoryId;
      });
    },
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<ProductDTO, "id">) => ProductService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Omit<ProductDTO, "id">>;
    }) => ProductService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ProductService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY });
    },
  });
}