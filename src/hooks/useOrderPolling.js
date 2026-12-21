import { useEffect, useState } from 'react';
import { orderService } from '../services/orderService';

export function useOrderPolling(orderId, interval = 10000) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!orderId) return;

    const pollOrder = async () => {
      try {
        setLoading(true);
        const response = await orderService.getOrderById(orderId);
        setOrder(response.order);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    // Initial fetch
    pollOrder();

    // Set up polling interval
    const intervalId = setInterval(pollOrder, interval);

    return () => clearInterval(intervalId);
  }, [orderId, interval]);

  return { order, loading, error };
}
