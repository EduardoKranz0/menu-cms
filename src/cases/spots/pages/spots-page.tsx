import { useState } from 'react'
import { useCreateSpot, useSpots } from '../hooks/use-hook'

export function SpotsPage() {
  const { data: spots = [], isLoading } = useSpots()
  const createSpot = useCreateSpot()

  const [name, setName] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) return

    setErrorMessage(null)
    setSuccessMessage(null)

    try {
      await createSpot.mutateAsync({
        name: trimmedName,
        active: true,
      })
      setName('')
      setSuccessMessage('Mesa cadastrada com sucesso!')
    } catch {
      setErrorMessage('Não foi possível cadastrar a mesa. Verifique o backend e tente novamente.')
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

      {/* Formulário para criar mesa */}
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

        {errorMessage && (
          <p className="text-sm text-red-600 font-medium">{errorMessage}</p>
        )}
        {successMessage && (
          <p className="text-sm text-green-700 font-medium">{successMessage}</p>
        )}

        <button
          type="submit"
          disabled={createSpot.isPending}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50 font-medium transition-colors"
        >
          {createSpot.isPending ? 'A salvar...' : '+ Criar Mesa'}
        </button>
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
                className="bg-white border rounded-lg p-4 shadow-sm flex items-center justify-between"
              >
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
            ))}
          </div>
        )}
      </div>
    </div>
  )
}