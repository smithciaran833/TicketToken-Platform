import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useEvents } from '../hooks/useEvents';
import { EventCard } from '../components/EventCard';
import { CategoryFilter } from '../components/CategoryFilter';

const { width } = Dimensions.get('window');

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

export const HomeScreen: React.FC = ({ navigation }: any) => {
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const { 
    events, 
    loading, 
    error, 
    fetchEvents, 
    fetchNearbyEvents 
  } = useEvents();

  useEffect(() => {
    fetchNearbyEvents();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchEvents();
    setRefreshing(false);
  };

  const filteredEvents = events.filter((event: Event) => {
    const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredEvent = events[0]; // First event as featured

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.greeting}>Good evening</Text>
          <TouchableOpacity style={styles.profileButton}>
            <Icon name="account-circle" size={32} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={styles.subtitle}>Discover amazing events</Text>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search events, artists, venues..."
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.filterButton}>
            <Icon name="tune" size={20} color="#3B82F6" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Featured Event */}
        {featuredEvent && (
          <View style={styles.featuredSection}>
            <Text style={styles.sectionTitle}>🔥 Featured Event</Text>
            <TouchableOpacity 
              style={styles.featuredCard}
              onPress={() => navigation.navigate('EventDetails', { eventId: featuredEvent.id })}
            >
              <LinearGradient
                colors={['#1a1a2e', '#16213e', '#0f0f23']}
                style={styles.featuredGradient}
              >
                <Image 
                  source={{ uri: featuredEvent.image }} 
                  style={styles.featuredImage}
                />
                <View style={styles.featuredContent}>
                  <Text style={styles.featuredTitle}>{featuredEvent.name}</Text>
                  <Text style={styles.featuredVenue}>📍 {featuredEvent.venue}</Text>
                  <Text style={styles.featuredDate}>🗓️ {featuredEvent.date} • {featuredEvent.time}</Text>
                  <View style={styles.featuredPriceContainer}>
                    <Text style={styles.featuredPrice}>From ${featuredEvent.price}</Text>
                    <View style={styles.availabilityBadge}>
                      <Text style={styles.availabilityText}>
                        {featuredEvent.ticketsAvailable} left
                      </Text>
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <CategoryFilter
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </View>

        {/* Upcoming Events */}
        <View style={styles.eventsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {filteredEvents.length === 0 ? (
            <View style={styles.emptyState}>
              <Icon name="event" size={48} color="#666" />
              <Text style={styles.emptyStateText}>No events found</Text>
              <Text style={styles.emptyStateSubtext}>Try adjusting your search or filters</Text>
            </View>
          ) : (
            filteredEvents.map((event: Event) => (
              <EventCard
                key={event.id}
                event={event}
                onPress={() => navigation.navigate('EventDetails', { eventId: event.id })}
              />
            ))
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('MyTickets')}
            >
              <Icon name="confirmation-number" size={24} color="#3B82F6" />
              <Text style={styles.quickActionText}>My Tickets</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('Marketplace')}
            >
              <Icon name="store" size={24} color="#10B981" />
              <Text style={styles.quickActionText}>Marketplace</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('Favorites')}
            >
              <Icon name="favorite" size={24} color="#EF4444" />
              <Text style={styles.quickActionText}>Favorites</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('Profile')}
            >
              <Icon name="person" size={24} color="#8B5CF6" />
              <Text style={styles.quickActionText}>Profile</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    padding: 20,
    paddingBottom: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginBottom: 20,
  },
  profileButton: {
    padding: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 48,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
  },
  filterButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  featuredSection: {
    padding: 20,
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 15,
  },
  featuredCard: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  featuredGradient: {
    flexDirection: 'row',
    padding: 20,
  },
  featuredImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 15,
  },
  featuredContent: {
    flex: 1,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  featuredVenue: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 4,
  },
  featuredDate: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 12,
  },
  featuredPriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuredPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3B82F6',
  },
  availabilityBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  availabilityText: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '600',
  },
  categoriesSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  eventsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  seeAllText: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#94a3b8',
    marginTop: 10,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 5,
  },
  quickActionsSection: {
    padding: 20,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (width - 60) / 2,
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginTop: 8,
  },
});
