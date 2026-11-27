import { api } from '@/lib/axios'
import type { CreateOrderDTO, OrderDTO, OrderStatus } from '../dtos/order.dto'

export const orderService = {
  async create(data: CreateOrderDTO): Promise<OrderDTO> {
    const response = await api.post<OrderDTO>('/orders', data)
    return response.data
  },

  async findAll(): Promise<OrderDTO[]> {
    const response = await api.get<OrderDTO[]>('/orders')
    return response.data
  },

  async findById(id: string): Promise<OrderDTO> {
    const response = await api.get<OrderDTO>(`/orders/${id}`)
    return response.data
  },

  async updateStatus(id: string, status: OrderStatus): Promise<OrderDTO> {
    const response = await api.patch<OrderDTO>(`/orders/${id}/status`, { status })
    return response.data
  },
}