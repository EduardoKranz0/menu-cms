// src/cases/orders/dtos/order.dto.ts

export interface ProductDTO {
  id?: string;
  name: string;
  price: number;
  categoryId: string;
  description?: string;
  picture: string;
}

export type OrderStatus = 'NEW' | 'PREPARING' | 'READY' | 'DELIVERY'

export interface CreateOrderItemDTO {
  productId: string
  quantity: number
}

export interface CreateOrderDTO {
  spotId: string
  items: CreateOrderItemDTO[]
}

export interface OrderItemDTO {
  id: string
  quantity: number
  price: number
  subtotal: number
  product: ProductDTO
}

export interface OrderGuestCheckDTO {
  id: string
  status?: string
  spotId?: string
  spot?: {
    id: string
    name?: string
    active?: boolean
  }
}

export interface OrderDTO {
  id: string
  createdAt: string
  total: number
  status: OrderStatus
  guestCheck?: OrderGuestCheckDTO
  items: OrderItemDTO[]
}