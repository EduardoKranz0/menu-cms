import { useState } from 'react'
import { useOrders, useUpdateOrderStatus } from '@/cases/orders/hooks/use-order'
import { useSpots } from '@/cases/spots/hooks/use-hook'
import { CreateOrderModal } from '@/cases/orders/components/create-order-modal'
import type { OrderStatus } from '@/cases/orders/dtos/order.dto'

export function GuestChecksPage() {
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(null)
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)

  const { data: spots = [], isLoading: isLoadingSpots } = useSpots()
  const { data: orders = [], isLoading: isLoadingOrders } = useOrders()
  const updateStatusMutation = useUpdateOrderStatus()

  const handleOpenCreateOrder = (spotId: string) => {
    setSelectedSpotId(spotId)
    setIsOrderModalOpen(true)
  }

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateStatusMutation.mutate({ id: orderId, status: newStatus })
  }

  const statusLabels: Record<OrderStatus, string> = {
    NEW: 'Novo',
    PREPARING: 'Em Preparo',
    READY: 'Pronto',
    DELIVERY: 'Entregue',
  }

  const isLoading = isLoadingSpots || isLoadingOrders

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gestão de Comandas</h1>
          <p className="text-sm text-gray-500">
            Acompanhe comandas abertas, adicione pedidos e gerencie o preparo.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-10 text-gray-500">A carregar pedidos e comandas...</div>
      ) : spots.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          Nenhuma mesa/spot cadastrada. Cadastre uma mesa antes de lançar pedidos.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spots.map((spot) => {
            const spotOrders = orders.filter((order) => {
              const guestCheck = order.guestCheck as
                | {
                    spotId?: string
                    spot_id?: string
                    spot?: { id?: string }
                  }
                | undefined
              const orderWithSpot = order as typeof order & {
                spotId?: string
                spot_id?: string
              }

              const orderSpotId =
                guestCheck?.spot?.id ??
                guestCheck?.spotId ??
                guestCheck?.spot_id ??
                orderWithSpot.spotId ??
                orderWithSpot.spot_id

              return orderSpotId === spot.id
            })

            return (
              <div
                key={spot.id}
                className="border rounded-lg shadow-sm bg-white p-5 flex flex-col justify-between space-y-4"
              >
                <div className="flex justify-between items-center border-b pb-2">
                  <h2 className="font-bold text-lg text-gray-700">{spot.name}</h2>
                  <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-800 font-medium">
                    Aberta
                  </span>
                </div>

                {/* Ações da Comanda */}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenCreateOrder(spot.id)}
                    className="w-full bg-blue-600 text-white text-sm py-2 px-3 rounded hover:bg-blue-700 font-medium transition-colors"
                  >
                    + Adicionar Pedido
                  </button>
                </div>

                {/* Listagem dos Pedidos vinculados a esta comanda */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-semibold uppercase text-gray-400 tracking-wider">
                    Pedidos Lançados
                  </h3>

                  {spotOrders.length === 0 ? (
                    <p className="text-xs text-gray-400 italic">Nenhum pedido lançado ainda.</p>
                  ) : (
                    spotOrders.map((order) => (
                      <div
                        key={order.id}
                        className="border rounded-md p-3 bg-gray-50 text-sm space-y-2"
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700">
                            #{order.id.slice(0, 8)}
                          </span>

                          {/* Seletor de Status do Pedido */}
                          <select
                            value={order.status}
                            onChange={(e) =>
                              handleStatusChange(order.id, e.target.value as OrderStatus)
                            }
                            className="text-xs font-medium border rounded px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                          >
                            {Object.entries(statusLabels).map(([value, label]) => (
                              <option key={value} value={value}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Itens do Pedido */}
                        <div className="text-xs text-gray-600 space-y-1 border-t pt-2">
                          {order.items?.map((item) => (
                            <div key={item.id} className="flex justify-between">
                              <span>
                                {item.quantity}x {item.product?.name || 'Produto'}
                              </span>
                              <span className="font-medium text-gray-500">
                                R$ {Number(item.subtotal || item.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-center text-xs border-t pt-2 font-bold text-gray-800">
                          <span>Total do Pedido:</span>
                          <span>R$ {Number(order.total).toFixed(2)}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Modal de Criação de Pedido */}
      {selectedSpotId && (
        <CreateOrderModal
          spotId={selectedSpotId}
          isOpen={isOrderModalOpen}
          onClose={() => {
            setIsOrderModalOpen(false)
            setSelectedSpotId(null)
          }}
        />
      )}
    </div>
  )
}