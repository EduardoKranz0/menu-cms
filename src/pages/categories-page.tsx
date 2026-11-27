import { useState, type FormEvent } from 'react'
import {
  useCategories,
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
} from '@/cases/categories/hooks/use-category'
import type { CategoryDTO } from '@/cases/categories/dtos/category.dto'

export function CategoriesPage() {
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('')
  const [active, setActive] = useState(true)
  const [editingCategory, setEditingCategory] = useState<CategoryDTO | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)

  const { data: categories = [], isLoading, isError } = useCategories()
  const createCategory = useCreateCategory()
  const updateCategory = useUpdateCategory()
  const deleteCategory = useDeleteCategory()

  const isSubmitting = createCategory.isPending || updateCategory.isPending

  function handleStartEdit(category: CategoryDTO) {
    setEditingCategory(category)
    setName(category.name)
    setIcon(category.icon ?? '')
    setActive(category.active)
    setFeedback(null)
  }

  function handleCancelEdit() {
    setEditingCategory(null)
    setName('')
    setIcon('')
    setActive(true)
    setFeedback(null)
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedIcon = icon.trim()

    if (!trimmedName) {
      setFeedback('Informe o nome da categoria antes de salvar.')
      return
    }

    setFeedback(null)

    const payload = {
      name: trimmedName,
      active,
      ...(trimmedIcon ? { icon: trimmedIcon } : {}),
    }

    try {
      if (editingCategory) {
        await updateCategory.mutateAsync({
          id: editingCategory.id,
          data: payload,
        })
        setFeedback('Categoria atualizada com sucesso!')
        setEditingCategory(null)
      } else {
        await createCategory.mutateAsync(payload)
        setFeedback('Categoria cadastrada com sucesso!')
      }

      setName('')
      setIcon('')
      setActive(true)
    } catch {
      setFeedback('Erro ao salvar a categoria. Verifique a API.')
    }
  }

  async function handleDelete(category: CategoryDTO) {
    const confirmed = window.confirm(
      `Deseja realmente excluir a categoria "${category.name}"?`
    )
    if (!confirmed) return

    setFeedback(null)

    try {
      await deleteCategory.mutateAsync(category.id)
      if (editingCategory?.id === category.id) {
        handleCancelEdit()
      }
      setFeedback('Categoria excluída com sucesso!')
    } catch {
      setFeedback('Erro ao excluir a categoria.')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Categorias</h1>
        <p className="text-sm text-muted-foreground">
          Gerencie as categorias do cardápio.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Ex.: Bebidas"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded border px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="Ícone (opcional)"
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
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
            : editingCategory
              ? 'Salvar alteração'
              : 'Cadastrar categoria'}
        </button>

        {editingCategory && (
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

      {isLoading && <p className="text-sm">Carregando categorias...</p>}

      {isError && (
        <p className="text-sm text-red-600">
          Não foi possível carregar as categorias da API.
        </p>
      )}

      {!isLoading && !isError && categories.length === 0 && (
        <p className="text-sm text-muted-foreground">
          Nenhuma categoria cadastrada.
        </p>
      )}

      {!isLoading && !isError && categories.length > 0 && (
        <ul className="space-y-2">
          {categories.map((category) => (
            <li
              key={category.id}
              className="flex items-center justify-between rounded border px-4 py-2"
            >
              <div className="flex items-center gap-3">
                <span className="font-medium">{category.name}</span>
                {category.icon && (
                  <span className="text-xs text-muted-foreground">
                    ({category.icon})
                  </span>
                )}
                <span className="text-xs text-muted-foreground">
                  {category.active ? 'Ativa' : 'Inativa'}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleStartEdit(category)}
                  className="rounded border px-3 py-1 text-sm"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(category)}
                  disabled={deleteCategory.isPending}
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