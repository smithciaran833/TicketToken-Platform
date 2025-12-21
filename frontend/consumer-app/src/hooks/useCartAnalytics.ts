import { useEffect } from 'react';
import { useCartStore } from '@/store/cart-store';

export function useCartAnalytics() {
  const { items, lastActivity, sessionId } = useCartStore();
  
  useEffect(() => {
    if (items.length === 0) return;

    const timeSinceActivity = Date.now() - lastActivity;
    const abandonmentThreshold = 30 * 60 * 1000; // 30 minutes

    if (timeSinceActivity > abandonmentThreshold) {
      fetch('/api/analytics/cart-abandonment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          items: items.map(item => ({
            eventId: item.eventId,
            tierId: item.tierId,
            quantity: item.quantity,
            value: item.price * item.quantity,
            timeInCart: Date.now() - item.addedAt
          })),
          abandonedAt: lastActivity,
          totalValue: items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        })
      }).catch(console.error);
    }
  }, [items, lastActivity, sessionId]);

  return {
    totalValue: items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    itemCount: items.length,
  };
}
