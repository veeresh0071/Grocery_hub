import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useOrderStore = create(
  persist(
    (set, get) => ({
      orders: [],
      currentOrder: null,

      createOrder: (orderData) => {
        const order = {
          id: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
          ...orderData,
          status: 'placed',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          timeline: [
            {
              status: 'placed',
              timestamp: new Date().toISOString(),
              description: 'Order placed successfully',
            },
          ],
        };

        set({
          orders: [order, ...get().orders],
          currentOrder: order,
        });

        return order;
      },

      updateOrderStatus: (orderId, newStatus) => {
        const statuses = ['placed', 'packed', 'out_for_delivery', 'delivered'];
        const statusIndex = statuses.indexOf(newStatus);

        if (statusIndex === -1) return;

        const timeline = [
          {
            status: newStatus,
            timestamp: new Date().toISOString(),
            description: `Order ${newStatus.replace('_', ' ')}`,
          },
        ];

        set({
          orders: get().orders.map((order) =>
            order.id === orderId
              ? {
                  ...order,
                  status: newStatus,
                  updatedAt: new Date().toISOString(),
                  timeline: [...order.timeline, ...timeline],
                }
              : order
          ),
        });
      },

      getOrderById: (orderId) => {
        return get().orders.find((order) => order.id === orderId);
      },

      getUserOrders: (userId) => {
        return get().orders.filter((order) => order.userId === userId);
      },
    }),
    { name: 'order-store' }
  )
);
