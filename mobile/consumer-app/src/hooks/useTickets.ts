import { useState, useEffect } from 'react';
import { SyncManager } from '../../shared/src/offline/SyncManager';

interface Ticket {
  id: string;
  eventName: string;
  venue: string;
  date: string;
  time: string;
  section: string;
  row: string;
  seat: string;
  qrCode: string;
  tier: 'general' | 'vip' | 'premium';
  status: 'valid' | 'used' | 'transferred';
  transferable: boolean;
  price: number;
}

const syncManager = new SyncManager();

export const useTickets = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTickets = async () => {
    setLoading(true);
    setError(null);

    try {
      if (syncManager.getNetworkStatus()) {
        // Online: fetch from API
        const response = await fetch('https://api.tickettoken.io/api/user/tickets');
        const data = await response.json();
        setTickets(data);
        
        // Store offline
        await syncManager.storeOfflineData('tickets', data);
      } else {
        // Offline: load from storage
        const offlineData = await syncManager.getOfflineData('tickets');
        if (offlineData) {
          setTickets(offlineData);
        } else {
          // Mock tickets for demo
          const mockTickets: Ticket[] = [
            {
              id: 'ticket_001',
              eventName: 'Miami Electronic Music Festival',
              venue: 'Bayfront Park',
              date: '2025-07-15',
              time: '8:00 PM',
              section: 'VIP',
              row: 'A',
              seat: '15',
              qrCode: JSON.stringify({
                ticketId: 'ticket_001',
                eventId: 'event_001',
                userId: 'user_001',
                timestamp: Date.now()
              }),
              tier: 'vip',
              status: 'valid',
              transferable: true,
              price: 150
            },
            {
              id: 'ticket_002',
              eventName: 'Hip Hop Underground',
              venue: 'Revolution Live',
              date: '2025-07-22',
              time: '10:00 PM',
              section: 'GA',
              row: '-',
              seat: '-',
              qrCode: JSON.stringify({
                ticketId: 'ticket_002',
                eventId: 'event_002',
                userId: 'user_001',
                timestamp: Date.now()
              }),
              tier: 'general',
              status: 'valid',
              transferable: true,
              price: 45
            }
          ];
          setTickets(mockTickets);
        }
      }
    } catch (err) {
      setError('Failed to fetch tickets');
      console.error('Error fetching tickets:', err);
    } finally {
      setLoading(false);
    }
  };

  const transferTicket = async (ticketId: string, recipientEmail: string) => {
    try {
      await syncManager.queueAction('TRANSFER_TICKET', {
        ticketId,
        recipientEmail,
        timestamp: Date.now()
      });

      // Update local state
      setTickets(prev => prev.map(ticket => 
        ticket.id === ticketId 
          ? { ...ticket, status: 'transferred' as const, transferable: false }
          : ticket
      ));
    } catch (error) {
      throw new Error('Failed to transfer ticket');
    }
  };

  return {
    tickets,
    loading,
    error,
    fetchTickets,
    transferTicket
  };
};
