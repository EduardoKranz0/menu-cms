import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { guestCheckService } from '../services/guest-check.service.ts'
import type { CreateGuestCheckDTO } from '../dtos/guest-check.dto'

export const GUEST_CHECK_QUERY_KEY = ['guest-checks']

export function useGuestCheck(id: string) {
  return useQuery({
    queryKey: [...GUEST_CHECK_QUERY_KEY, id],
    queryFn: () => guestCheckService.findById(id),
    enabled: Boolean(id),
    retry: false,
  })
}

export function useCreateGuestCheck() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateGuestCheckDTO) => guestCheckService.create(data),
    onSuccess: (created) => {
      queryClient.setQueryData([...GUEST_CHECK_QUERY_KEY, created.id], created)
    },
  })
}

export function useCloseGuestCheck() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => guestCheckService.close(id),
    onSuccess: (updated) => {
      queryClient.setQueryData([...GUEST_CHECK_QUERY_KEY, updated.id], updated)
    },
  })
}