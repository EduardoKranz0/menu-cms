import { useState } from 'react'
import {
  useCreateSpot,
  useDeleteSpot,
  useSpots,
  useUpdateSpot,
  type SpotDTO,
} from '../hooks/use-hook'

export function SpotsPage() {
  const { data: spots = [], isLoading } = useSpots()
  const createSpot = useCreateSpot()
  const updateSpot = useUpdateSpot()
  const deleteSpot = useDeleteSpot()

  const [editingSpot, setEditingSpot] = useState<SpotDTO | null>(null)
  const [name, setName] = useState('')
  const [active, setActive] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const isSubmitting = createSpot.isPending || updateSpot.isPending

  const handleStartEdit = (spot: SpotDTO) => {
    setEditingSpot(spot)
    setName(spot.name)
    setActive(spot.active)
    setErrorMessage(null)
    setSuccessMessage(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelEdit = () => {
    setEditingSpot(null)
    setName('')
    setActive(true)
    setErrorMessage(null)
    setSuccessMessage(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) return

    setErrorMessage(null)
    setSuccessMessage(null)

    try {
      if (editingSpot) {
        await updateSpot.mutateAsync({
          id: editingSpot.id,
          name: trimmedName,
          active,
        })
        setEditingSpot(null)
        setName('')
        setActive(true)
        setSuccessMessage('Mesa atualizada com sucesso!')
      } else {
        await createSpot.mutateAsync({
          name: trimmedName,
          active: true,
        })
        setName('')
        setActive(true)
        setSuccessMessage('Mesa cadastrada com sucesso!')
      }
    } catch {
      setErrorMessage(
        editingSpot
          ? 'Não foi possível atualizar a mesa. Verifique o backend e tente novamente.'
          : 'Não foi possível cadastrar a mesa. Verifique o backend e tente novamente.',
      )
    }
  }

  const handleDelete = async (spot: SpotDTO) => {
    const confirmed = window.confirm(`Deseja realmente excluir a "${spot.name}"?`)
    if (!confirmed) return

    setErrorMessage(null)
    setSuccessMessage(null)
    setDeletingId(spot.id)

    try {
      await deleteSpot.mutateAsync(spot.id)
      if (editingSpot?.id === spot.id) {
        setEditingSpot(null)
        setName('')
        setActive(true)
      }
      setSuccessMessage('Mesa excluída com sucesso!')
    } catch {
      setErrorMessage('Não foi possível excluir a mesa. Verifique o backend e tente novamente.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-800">Cadastro de Mesas</h1>
        <p className="text-sm text-gray-500">
          Cadastre novas mesas para disponibilizá-las na Gestão de Comandas.
        </p>
      </div>

      {/* Formulário para criar ou editar mesa */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-lg p-5 shadow-sm space-y-4 max-w-md"
      >
        <div>
          <label htmlFor="spot-name-input" className="block text-sm font-medium mb-1">
            Nome / Identificação da Mesa
          </label>
          <input
            id="spot-name-input"
            name="name"
            type="text"
            placeholder="Ex: Mesa 03"
            className="w-full border rounded p-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {editingSpot && (
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
            />
            Mesa ativa
          </label>
        )}

        {errorMessage && (
          <p className="text-sm text-red-600 font-medium">{errorMessage}</p>
        )}
        {successMessage && (
          <p className="text-sm text-green-700 font-medium">{successMessage}</p>
        )}

        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50 font-medium transition-colors"
          >
            {isSubmitting
              ? 'A salvar...'
              : editingSpot
                ? 'Salvar alteração'
                : '+ Criar Mesa'}
          </button>

          {editingSpot && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="border px-4 py-2 rounded hover:bg-gray-50 text-sm font-medium transition-colors"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {/* Listagem das mesas cadastradas */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold uppercase text-gray-500 tracking-wider">
          Mesas Cadastradas
        </h2>

        {isLoading ? (
          <p className="text-sm text-gray-500">A carregar mesas...</p>
        ) : spots.length === 0 ? (
          <p className="text-sm text-gray-400 italic">Nenhuma mesa cadastrada ainda.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {spots.map((spot) => (
              <div
                key={spot.id}
                className="bg-white border rounded-lg p-4 shadow-sm flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-gray-800">{spot.name}</span>
                  <span
                    className={`px-2 py-1 text-xs rounded font-medium ${
                      spot.active
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {spot.active ? 'Ativa' : 'Inativa'}
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t">
                  <button
                    type="button"
                    onClick={() => handleStartEdit(spot)}
                    className="border px-2.5 py-1 rounded text-xs font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(spot)}
                    disabled={deletingId === spot.id}
                    className="border border-red-300 px-2.5 py-1 rounded text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    {deletingId === spot.id ? 'A excluir...' : 'Excluir'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}