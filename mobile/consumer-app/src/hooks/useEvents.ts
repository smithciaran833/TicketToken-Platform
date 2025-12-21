import { useState, useEffect } from 'react';
import { SyncManager } from '../../shared/src/offline/SyncManager';

interface Event {
  id: string;
  name: string;
  venue: string;
  date: string;
  time: string;
  price: number;
  image: string;
  category: string;
  ticketsAvailable: number;
  totalTickets: number;
}

const syncManager = new SyncManager();

export const useEvents = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);

    try {
      if (syncManager.getNetworkStatus()) {
        // Online: fetch from API
        const response = await fetch('https://api.tickettoken.io/api/events');
        const data = await response.json();
        setEvents(data);
        
        // Store offline for later
        await syncManager.storeOfflineData('events', data);
      } else {
        // Offline: load from storage
        const offlineData = await syncManager.getOfflineData('events');
        if (offlineData) {
          setEvents(offlineData);
        } else {
          setError('No offline data available');
        }
      }
    } catch (err) {
      setError('Failed to fetch events');
      
      // Try offline data as fallback
      const offlineData = await syncManager.getOfflineData('events');
      if (offlineData) {
        setEvents(offlineData);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchNearbyEvents = async () => {
    // Mock location-based events
    const mockEvents: Event[] = [
      {
        id: '1',
        name: 'Miami Electronic Music Festival',
        venue: 'Bayfront Park',
        date: '2025-07-15',
        time: '8:00 PM',
        price: 75,
        image: 'https://example.com/event1.jpg',
        category: 'electronic',
        ticketsAvailable: 250,
        totalTickets: 1000
      },
      {
        id: '2',
        name: 'Hip Hop Underground',
        venue: 'Revolution Live',
        date: '2025-07-22',
        time: '10:00 PM',
        price: 45,
        image: 'https://example.com/event2.jpg',
        category: 'hip-hop',
        ticketsAvailable: 80,
        totalTickets: 300
      },
      {
        id: '3',
        name: 'Summer Pool Party',
        venue: 'Fontainebleau Miami Beach',
        date: '2025-07-30',
        time: '2:00 PM',
        price: 120,
        image: 'https://example.com/event3.jpg',
        category: 'pool-party',
        ticketsAvailable: 15,
        totalTickets: 500
      }
    ];

    setEvents(mockEvents);
    await syncManager.storeOfflineData('events', mockEvents);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return {
    events,
    loading,
    error,
    fetchEvents,
    fetchNearbyEvents
  };
};
