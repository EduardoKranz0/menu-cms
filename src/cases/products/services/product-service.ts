import { api } from "@/lib/axios";
import type { ProductDTO } from "../dtos/product-dto";

const ENDPOINT = "/products";

export const ProductService = {
  async listAll(categoryId?: string): Promise<ProductDTO[]> {
    const result = await api.get<ProductDTO[]>(ENDPOINT, {
      params: categoryId ? { categoryId } : undefined,
    });
    return result.data;
  },

  async findOne(id: string): Promise<ProductDTO> {
    const result = await api.get<ProductDTO>(`${ENDPOINT}/${id}`);
    return result.data;
  },

  async create(data: Omit<ProductDTO, "id">): Promise<ProductDTO> {
    const result = await api.post<ProductDTO>(ENDPOINT, data);
    return result.data;
  },

  async update(id: string, data: Partial<Omit<ProductDTO, "id">>): Promise<ProductDTO> {
    const result = await api.patch<ProductDTO>(`${ENDPOINT}/${id}`, data);
    return result.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`${ENDPOINT}/${id}`);
  },
};