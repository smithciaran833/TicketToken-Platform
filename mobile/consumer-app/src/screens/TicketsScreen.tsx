import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { TicketCard } from '../components/TicketCard';
import { useTickets } from '../hooks/useTickets';

const { width } = Dimensions.get('window');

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
}

export const TicketsScreen: React.FC = ({ navigation }: any) => {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const { tickets, loading, fetchTickets } = useTickets();

  useEffect(() => {
    fetchTickets();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTickets();
    setRefreshing(false);
  };

  const filterOptions = [
    { key: 'all', label: 'All Tickets', icon: 'confirmation-number' },
    { key: 'upcoming', label: 'Upcoming', icon: 'schedule' },
    { key: 'past', label: 'Past Events', icon: 'history' },
    { key: 'transferred', label: 'Transferred', icon: 'swap-horiz' },
  ];

  const filteredTickets = tickets.filter((ticket: Ticket) => {
    const now = new Date();
    const eventDate = new Date(ticket.date);
    
    switch (selectedFilter) {
      case 'upcoming':
        return eventDate > now && ticket.status === 'valid';
      case 'past':
        return eventDate <= now || ticket.status === 'used';
      case 'transferred':
        return ticket.status === 'transferred';
      default:
        return true;
    }
  });

  const upcomingTickets = tickets.filter((ticket: Ticket) => {
    const eventDate = new Date(ticket.date);
    return eventDate > new Date() && ticket.status === 'valid';
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Tickets</Text>
        <TouchableOpacity 
          style={styles.scanButton}
          onPress={() => navigation.navigate('TicketScanner')}
        >
          <Icon name="qr-code-scanner" size={24} color="#3B82F6" />
        </TouchableOpacity>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{upcomingTickets.length}</Text>
          <Text style={styles.statsLabel}>Upcoming Events</Text>
        </View>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{tickets.length}</Text>
          <Text style={styles.statsLabel}>Total Tickets</Text>
        </View>
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>
            ${tickets.reduce((sum: number, ticket: any) => sum + (ticket.price || 0), 0)}
          </Text>
          <Text style={styles.statsLabel}>Total Spent</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {filterOptions.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.filterTab,
              selectedFilter === option.key && styles.filterTabActive
            ]}
            onPress={() => setSelectedFilter(option.key)}
          >
            <Icon 
              name={option.icon} 
              size={18} 
              color={selectedFilter === option.key ? '#3B82F6' : '#94a3b8'} 
            />
            <Text style={[
              styles.filterTabText,
              selectedFilter === option.key && styles.filterTabTextActive
            ]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Tickets List */}
      <ScrollView
        style={styles.ticketsList}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {filteredTickets.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="confirmation-number" size={64} color="#64748b" />
            <Text style={styles.emptyStateTitle}>No tickets found</Text>
            <Text style={styles.emptyStateText}>
              {selectedFilter === 'all' 
                ? "You don't have any tickets yet. Start exploring events!"
                : `No ${selectedFilter} tickets to show.`
              }
            </Text>
            <TouchableOpacity 
              style={styles.exploreButton}
              onPress={() => navigation.navigate('Home')}
            >
              <Text style={styles.exploreButtonText}>Explore Events</Text>
            </TouchableOpacity>
          </View>
        ) : (
          filteredTickets.map((ticket: Ticket, index: number) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onPress={() => navigation.navigate('TicketDetails', { ticketId: ticket.id })}
              onTransfer={() => navigation.navigate('TransferTicket', { ticketId: ticket.id })}
              style={{ marginBottom: 16 }}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  scanButton: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    padding: 12,
    borderRadius: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statsCard: {
    flex: 1,
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  statsNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: 4,
  },
  statsLabel: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
  },
  filterContainer: {
    marginBottom: 20,
  },
  filterContent: {
    paddingHorizontal: 20,
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  filterTabActive: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
  },
  filterTabText: {
    fontSize: 14,
    color: '#94a3b8',
    marginLeft: 6,
    fontWeight: '500',
  },
  filterTabTextActive: {
    color: '#3B82F6',
  },
  ticketsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#94a3b8',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  exploreButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  exploreButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
