import { useState, type FormEvent } from "react";
import {
  useCreateSpot,
  useDeleteSpot,
  useSpots,
  useUpdateSpot,
  type SpotDTO,
} from "@/cases/spots/hooks/use-hook";

export function SpotsPage() {
  const [name, setName] = useState("");
  const [active, setActive] = useState(true);
  const [editingSpot, setEditingSpot] = useState<SpotDTO | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const { data: spots = [], isLoading, isError } = useSpots();
  const createSpot = useCreateSpot();
  const updateSpot = useUpdateSpot();
  const deleteSpot = useDeleteSpot();

  const isSubmitting = createSpot.isPending || updateSpot.isPending;

  function handleStartEdit(spot: SpotDTO) {
    setEditingSpot(spot);
    setName(spot.name);
    setActive(spot.active);
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCancelEdit() {
    setEditingSpot(null);
    setName("");
    setActive(true);
    setFeedback(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setFeedback("Informe o nome da mesa antes de salvar.");
      return;
    }

    setFeedback(null);

    try {
      if (editingSpot) {
        await updateSpot.mutateAsync({
          id: editingSpot.id,
          name: trimmedName,
          active,
        });
        setFeedback("Mesa atualizada com sucesso!");
        handleCancelEdit();
      } else {
        await createSpot.mutateAsync({
          name: trimmedName,
          active,
        });
        setFeedback("Mesa cadastrada com sucesso!");
        setName("");
        setActive(true);
      }
    } catch {
      setFeedback("Erro ao salvar a mesa. Verifique a API.");
    }
  }

  async function handleDelete(spot: SpotDTO) {
    const confirmed = window.confirm(
      `Deseja realmente excluir a mesa "${spot.name}"?`
    );
    if (!confirmed) return;

    setFeedback(null);

    try {
      await deleteSpot.mutateAsync(spot.id);
      if (editingSpot?.id === spot.id) {
        handleCancelEdit();
      }
      setFeedback("Mesa excluída com sucesso!");
    } catch {
      setFeedback("Erro ao excluir a mesa. Verifique a API.");
    }
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Cadastro de Mesas</h1>
        <p className="text-sm text-muted-foreground">
          Cadastre e gerencie as mesas para disponibilizá-las na Gestão de Comandas.
        </p>
      </div>

      {/* Formulário de Criar / Editar */}
      <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-3 rounded-xl border p-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold">Nome / Identificação da Mesa</label>
          <input
            type="text"
            placeholder="Ex.: Mesa 03"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded border px-3 py-2 text-sm"
          />
        </div>

        <label className="mt-5 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
          />
          Ativa
        </label>

        <div className="mt-5 flex gap-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isSubmitting
              ? "Salvando..."
              : editingSpot
                ? "Salvar alteração"
                : "+ Criar Mesa"}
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
        </div>
      </form>

      {feedback && <p className="text-sm font-medium" role="status">{feedback}</p>}

      {isLoading && <p className="text-sm">Carregando mesas...</p>}

      {isError && (
        <p className="text-sm text-red-600">
          Não foi possível carregar as mesas da API.
        </p>
      )}

      {!isLoading && !isError && spots.length === 0 && (
        <p className="text-sm text-muted-foreground">Nenhuma mesa cadastrada.</p>
      )}

      {/* Listagem das Mesas com Editar e Excluir */}
      {!isLoading && !isError && spots.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Mesas Cadastradas
          </h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {spots.map((spot) => (
              <li
                key={spot.id}
                className="flex items-center justify-between rounded-xl border bg-card p-4 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="font-bold text-base">{spot.name}</span>
                  <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">
                    {spot.active ? "Ativa" : "Inativa"}
                  </span>
                </div>

                {/* AQUI FICAM OS BOTÕES DE EDITAR E EXCLUIR DA MESA */}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleStartEdit(spot)}
                    className="rounded border px-2.5 py-1 text-xs font-medium hover:bg-muted"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(spot)}
                    disabled={deleteSpot.isPending}
                    className="rounded border border-red-500 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    Excluir
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}