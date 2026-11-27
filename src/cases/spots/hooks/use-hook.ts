import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'

// Ajuste a baseURL/instância api caso você tenha um arquivo api.ts centralizado
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
})

export interface SpotDTO {
  id: string
  name: string
  active: boolean
}

export interface CreateSpotDTO {
  name: string
  active?: boolean
}

export interface UpdateSpotDTO {
  id: string
  name: string
  active?: boolean
}

export function useSpots() {
  return useQuery<SpotDTO[]>({
    queryKey: ['spots'],
    queryFn: async () => {
      const { data } = await api.get('/spots')
      return data
    },
  })
}

export function useCreateSpot() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (payload: CreateSpotDTO) => {
      const { data } = await api.post('/spots', payload)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['spots'] })
    },
  })
}

export function useUpdateSpot() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, ...payload }: UpdateSpotDTO) => {
      const { data } = await api.patch(`/spots/${id}`, payload)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['spots'] })
    },
  })
}

export function useDeleteSpot() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/spots/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['spots'] })
    },
  })
}