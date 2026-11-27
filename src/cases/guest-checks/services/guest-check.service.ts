// src/cases/guest-checks/services/guest-check.service.ts
import { api } from '@/lib/axios'
import type { CreateGuestCheckDTO, GuestCheckDTO } from '../dtos/guest-check.dto'

export const guestCheckService = {
  async findById(id: string): Promise<GuestCheckDTO> {
    const response = await api.get<GuestCheckDTO>(`/guest-check/${id}`)
    return response.data
  },

  async create(data: CreateGuestCheckDTO): Promise<GuestCheckDTO> {
    const response = await api.post<GuestCheckDTO>('/guest-check', data)
    return response.data
  },

  async close(id: string): Promise<GuestCheckDTO> {
    const response = await api.patch<GuestCheckDTO>(`/guest-check/${id}/close`)
    return response.data
  },
}