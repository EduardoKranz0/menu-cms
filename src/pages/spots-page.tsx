import { useState, type FormEvent } from 'react'
import {
  useCreateSpot,
  useDeleteSpot,
  useSpots,
  useUpdateSpot,
  type SpotDTO,
} from '@/cases/spots/hooks/use-hook'

export function SpotsPage() {
  const [name, setName] = useState('')
  const [active, setActive] = useState(true)
  const [editingSpot, setEditingSpot] = useState<SpotDTO | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)

  const { data: spots = [], isLoading, isError } = useSpots()
  const createSpot = useCreateSpot()
  const updateSpot = useUpdateSpot()
  const deleteSpot = useDeleteSpot()

  const isSubmitting = createSpot.isPending || updateSpot.isPending

  function handleStartEdit(spot: SpotDTO) {
    setEditingSpot(spot)
    setName(spot.name)
    setActive(spot.active)
    setFeedback(null)
  }

  function handleCancelEdit() {
    setEditingSpot(null)
    setName('')
    setActive(true)
    setFeedback(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim()

    if (!trimmedName) {
      setFeedback('Informe o nome da mesa antes de salvar.')
      return
    }

    setFeedback(null)

    try {
      if (editingSpot) {
        await updateSpot.mutateAsync({
          id: editingSpot.id,
          name: trimmedName,
          active,
        })
        setFeedback('Mesa atualizada com sucesso!')
        setEditingSpot(null)
      } else {
        await createSpot.mutateAsync({
          name: trimmedName,
          active,
        })
        setFeedback('Mesa cadastrada com sucesso!')
      }
      setName('')
      setActive(true)
    } catch {
      setFeedback('Erro ao salvar a mesa. Verifique a API.')
    }
  }

  async function handleDelete(spot: SpotDTO) {
    const confirmed = window.confirm(
      `Deseja realmente excluir a mesa "${spot.name}"?`,
    )
    if (!confirmed) return

    setFeedback(null)

    try {
      await deleteSpot.mutateAsync(spot.id)
      if (editingSpot?.id === spot.id) {
        handleCancelEdit()
      }
      setFeedback('Mesa excluída com sucesso!')
    } catch {
      setFeedback('Erro ao excluir a mesa.')
    }
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Mesas (Spots)</h1>
        <p className="text-sm text-muted-foreground">
          Gerencie as mesas cadastradas no restaurante.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Ex.: Mesa 01"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded border px-3 py-2 text-sm"
        />

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
          />
          Ativa
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-black px-4 py-2 text-sm text-white disabled:opacity-50"
        >
          {isSubmitting
            ? 'Salvando...'
            : editingSpot
              ? 'Salvar alteração'
              : 'Cadastrar mesa'}
        </button>

        {editingSpot && (
          <button
            type="button"
            onClick={handleCancelEdit}
            className="rounded border px-4 py-2 text-sm"
          >
            Cancelar
          </button>
        )}
      </form>

      {feedback && <p className="text-sm font-medium">{feedback}</p>}

      {isLoading && <p className="text-sm">Carregando mesas...</p>}

      {isError && (
        <p className="text-sm text-red-600">
          Não foi possível carregar as mesas da API.
        </p>
      )}

      {!isLoading && !isError && spots.length === 0 && (
        <p className="text-sm text-muted-foreground">Nenhuma mesa cadastrada.</p>
      )}

      {!isLoading && !isError && spots.length > 0 && (
        <ul className="space-y-2">
          {spots.map((spot) => (
            <li
              key={spot.id}
              className="flex items-center justify-between rounded border px-4 py-2"
            >
              <div className="flex items-center gap-2">
                <span>{spot.name}</span>
                <span className="rounded bg-gray-100 px-2 py-0.5 text-xs">
                  {spot.active ? 'Ativa' : 'Inativa'}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleStartEdit(spot)}
                  className="rounded border px-3 py-1 text-sm"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(spot)}
                  disabled={deleteSpot.isPending}
                  className="rounded border border-red-500 px-3 py-1 text-sm text-red-600 disabled:opacity-50"
                >
                  Excluir
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}