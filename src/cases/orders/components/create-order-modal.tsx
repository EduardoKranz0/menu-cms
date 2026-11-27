import { useState } from 'react'
import { useProducts } from '@/cases/products/hooks/use-product'
import { useCreateOrder } from '../hooks/use-order'

interface CreateOrderModalProps {
  spotId: string
  isOpen: boolean
  onClose: () => void
}

export function CreateOrderModal({ spotId, isOpen, onClose }: CreateOrderModalProps) {
  const { data: products = [], isLoading } = useProducts()
  const createOrder = useCreateOrder()

  const [selectedProductId, setSelectedProductId] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  if (!isOpen) return null

  const handleClose = () => {
    setErrorMessage(null)
    setSelectedProductId('')
    setQuantity(1)
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedProductId || quantity <= 0) return

    setErrorMessage(null)

    try {
      await createOrder.mutateAsync({
        spotId,
        items: [
          {
            productId: selectedProductId,
            quantity: Number(quantity),
          },
        ],
      })

      handleClose()
    } catch {
      setErrorMessage('Não foi possível adicionar o pedido. Tente novamente.')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl">
        <h2 className="text-xl font-bold mb-4">Adicionar Pedido à Comanda</h2>

        {isLoading ? (
          <p>A carregar produtos...</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="order-product-select" className="block text-sm font-medium mb-1">
                Produto
              </label>
              <select
                id="order-product-select"
                name="productId"
                className="w-full border rounded p-2"
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                required
              >
                <option value="">Selecione um produto...</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} - R$ {product.price}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="order-quantity-input" className="block text-sm font-medium mb-1">
                Quantidade
              </label>
              <input
                id="order-quantity-input"
                name="quantity"
                type="number"
                min="1"
                className="w-full border rounded p-2"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                required
              />
            </div>

            {errorMessage && (
              <p className="text-sm text-red-600 font-medium">{errorMessage}</p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={createOrder.isPending}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
              >
                {createOrder.isPending ? 'A enviar...' : 'Confirmar Pedido'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}