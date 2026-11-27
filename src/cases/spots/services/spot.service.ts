import { api } from '@/lib/axios'
import type { SpotDTO } from '../dtos/spot.dto'

const ENDPOINT = '/spots'

export const SpotService = {
  async listAll(): Promise<SpotDTO[]> {
    const result = await api.get<SpotDTO[]>(ENDPOINT)
    return result.data
  },

  async findOne(id: string): Promise<SpotDTO> {
    const result = await api.get<SpotDTO>(`${ENDPOINT}/${id}`)
    return result.data
  },

  async create(name: string): Promise<SpotDTO> {
    const result = await api.post<SpotDTO>(ENDPOINT, { name })
    return result.data
  },

  async update(id: string, name: string): Promise<SpotDTO> {
    const result = await api.patch<SpotDTO>(`${ENDPOINT}/${id}`, { name })
    return result.data
  },

  async delete(id: string): Promise<void> {
    await api.delete(`${ENDPOINT}/${id}`)
  },
}