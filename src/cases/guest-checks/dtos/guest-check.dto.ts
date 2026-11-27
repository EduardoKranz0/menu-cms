// src/cases/guest-checks/dtos/guest-check.dto.ts
import type { SpotDTO } from '@/cases/spots/dtos/spot.dto'

export type GuestCheckStatus = 'OPNED' | 'CLOSED'

export interface CreateGuestCheckDTO {
  spotId: string
}

export interface GuestCheckDTO {
  id: string
  CreatedAt?: string
  created_at?: string
  status: GuestCheckStatus
  spot?: SpotDTO
}