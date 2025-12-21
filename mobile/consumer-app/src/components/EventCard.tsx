import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FastImage from 'react-native-fast-image';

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

interface EventCardProps {
  event: Event;
  onPress: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onPress }) => {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      month: date.toLocaleDateString('en', { month: 'short' }),
      day: date.getDate(),
      weekday: date.toLocaleDateString('en', { weekday: 'short' }),
    };
  };

  const getAvailabilityStatus = () => {
    const ratio = event.ticketsAvailable / event.totalTickets;
    if (ratio < 0.1) return { text: 'Almost Sold Out', color: '#EF4444' };
    if (ratio < 0.3) return { text: 'Selling Fast', color: '#F59E0B' };
    return { text: 'Available', color: '#10B981' };
  };

  const dateInfo = formatDate(event.date);
  const availability = getAvailabilityStatus();

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <LinearGradient
        colors={['rgba(30, 41, 59, 0.9)', 'rgba(15, 15, 35, 0.9)']}
        style={styles.card}
      >
        {/* Event Image */}
        <View style={styles.imageContainer}>
          <FastImage
            source={{ 
              uri: event.image || 'https://via.placeholder.com/120x120/3B82F6/FFFFFF?text=Event',
              priority: FastImage.priority.normal,
            }}
            style={styles.eventImage}
            resizeMode={FastImage.resizeMode.cover}
          />
          
          {/* Date Badge */}
          <View style={styles.dateBadge}>
            <Text style={styles.dateMonth}>{dateInfo.month}</Text>
            <Text style={styles.dateDay}>{dateInfo.day}</Text>
          </View>
        </View>

        {/* Event Details */}
        <View style={styles.eventDetails}>
          <View style={styles.eventHeader}>
            <Text style={styles.eventName} numberOfLines={2}>
              {event.name}
            </Text>
            <Text style={styles.eventPrice}>
              ${event.price}
            </Text>
          </View>

          <View style={styles.eventMeta}>
            <View style={styles.metaRow}>
              <Icon name="location-on" size={14} color="#94a3b8" />
              <Text style={styles.metaText} numberOfLines={1}>
                {event.venue}
              </Text>
            </View>
            
            <View style={styles.metaRow}>
              <Icon name="schedule" size={14} color="#94a3b8" />
              <Text style={styles.metaText}>
                {dateInfo.weekday} • {event.time}
              </Text>
            </View>
          </View>

          {/* Availability Status */}
          <View style={styles.availabilityContainer}>
            <View style={[styles.availabilityBadge, { backgroundColor: availability.color + '20' }]}>
              <View style={[styles.availabilityDot, { backgroundColor: availability.color }]} />
              <Text style={[styles.availabilityText, { color: availability.color }]}>
                {availability.text}
              </Text>
            </View>
            
            <Text style={styles.ticketsLeft}>
              {event.ticketsAvailable} left
            </Text>
          </View>

          {/* Category Tag */}
          <View style={styles.categoryContainer}>
            <View style={styles.categoryTag}>
              <Text style={styles.categoryText}>
                {event.category.toUpperCase()}
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Action Button */}
        <TouchableOpacity style={styles.quickActionButton}>
          <Icon name="arrow-forward" size={20} color="#3B82F6" />
        </TouchableOpacity>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  imageContainer: {
    position: 'relative',
    marginRight: 16,
  },
  eventImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  dateBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 4,
    alignItems: 'center',
    minWidth: 32,
  },
  dateMonth: {
    fontSize: 8,
    fontWeight: '600',
    color: 'white',
  },
  dateDay: {
    fontSize: 12,
    fontWeight: '700',
    color: 'white',
  },
  eventDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  eventName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
    marginRight: 8,
  },
  eventPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3B82F6',
  },
  eventMeta: {
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#94a3b8',
    marginLeft: 4,
    flex: 1,
  },
  availabilityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  availabilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  availabilityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  availabilityText: {
    fontSize: 10,
    fontWeight: '600',
  },
  ticketsLeft: {
    fontSize: 10,
    color: '#64748b',
  },
  categoryContainer: {
    flexDirection: 'row',
  },
  categoryTag: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  categoryText: {
    fontSize: 8,
    fontWeight: '600',
    color: '#8B5CF6',
  },
  quickActionButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 32,
    height: 32,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderRadius: 8,
  },
});
