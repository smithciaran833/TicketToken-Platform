import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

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
  transferable?: boolean;
}

interface TicketCardProps {
  ticket: Ticket;
  onPress?: () => void;
  onTransfer?: () => void;
  style?: any;
}

export const TicketCard: React.FC<TicketCardProps> = ({ 
  ticket, 
  onPress, 
  onTransfer,
  style 
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const flipAnimation = useRef(new Animated.Value(0)).current;
  const scaleAnimation = useRef(new Animated.Value(1)).current;

  const flipCard = () => {
    Animated.timing(flipAnimation, {
      toValue: isFlipped ? 0 : 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
    setIsFlipped(!isFlipped);
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnimation, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnimation, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const frontAnimatedStyle = {
    transform: [
      {
        rotateY: flipAnimation.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '180deg'],
        }),
      },
      { scale: scaleAnimation },
    ],
  };

  const backAnimatedStyle = {
    transform: [
      {
        rotateY: flipAnimation.interpolate({
          inputRange: [0, 1],
          outputRange: ['180deg', '360deg'],
        }),
      },
      { scale: scaleAnimation },
    ],
  };

  const getTierGradient = () => {
    switch (ticket.tier) {
      case 'vip':
        return ['#FFD700', '#FFA500', '#FF8C00'];
      case 'premium':
        return ['#C0C0C0', '#A0A0A0', '#808080'];
      default:
        return ['#3B82F6', '#2563EB', '#1E40AF'];
    }
  };

  const getStatusColor = () => {
    switch (ticket.status) {
      case 'used':
        return '#64748b';
      case 'transferred':
        return '#f59e0b';
      default:
        return '#10b981';
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      month: date.toLocaleDateString('en', { month: 'short' }),
      day: date.getDate(),
      weekday: date.toLocaleDateString('en', { weekday: 'short' }),
    };
  };

  const dateInfo = formatDate(ticket.date);

  return (
    <Animated.View style={[styles.container, style]}>
      {/* Front Side */}
      <Animated.View style={[styles.card, frontAnimatedStyle]}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          <LinearGradient
            colors={getTierGradient()}
            style={styles.cardGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            {/* Ticket Header */}
            <View style={styles.cardHeader}>
              <View style={styles.dateContainer}>
                <Text style={styles.dateMonth}>{dateInfo.month}</Text>
                <Text style={styles.dateDay}>{dateInfo.day}</Text>
                <Text style={styles.dateWeekday}>{dateInfo.weekday}</Text>
              </View>
              
              <View style={styles.headerRight}>
                <View style={styles.tierBadge}>
                  <Text style={styles.tierText}>{ticket.tier.toUpperCase()}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
                  <Text style={styles.statusText}>{ticket.status.toUpperCase()}</Text>
                </View>
              </View>
            </View>

            {/* Event Info */}
            <View style={styles.eventInfo}>
              <Text style={styles.eventName} numberOfLines={2}>
                {ticket.eventName}
              </Text>
              <View style={styles.venueRow}>
                <Icon name="location-on" size={16} color="rgba(255,255,255,0.8)" />
                <Text style={styles.venue}>{ticket.venue}</Text>
              </View>
              <View style={styles.timeRow}>
                <Icon name="schedule" size={16} color="rgba(255,255,255,0.8)" />
                <Text style={styles.time}>{ticket.time}</Text>
              </View>
            </View>

            {/* Seat Info */}
            <View style={styles.seatInfo}>
              <View style={styles.seatRow}>
                <Text style={styles.seatLabel}>Section</Text>
                <Text style={styles.seatValue}>{ticket.section}</Text>
              </View>
              <View style={styles.seatRow}>
                <Text style={styles.seatLabel}>Row</Text>
                <Text style={styles.seatValue}>{ticket.row}</Text>
              </View>
              <View style={styles.seatRow}>
                <Text style={styles.seatLabel}>Seat</Text>
                <Text style={styles.seatValue}>{ticket.seat}</Text>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
              <TouchableOpacity onPress={flipCard} style={styles.actionButton}>
                <Icon name="qr-code" size={20} color="rgba(255,255,255,0.9)" />
                <Text style={styles.actionText}>Show QR</Text>
              </TouchableOpacity>
              
              {ticket.transferable && ticket.status === 'valid' && (
                <TouchableOpacity onPress={onTransfer} style={styles.actionButton}>
                  <Icon name="send" size={20} color="rgba(255,255,255,0.9)" />
                  <Text style={styles.actionText}>Transfer</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Decorative Elements */}
            <View style={styles.decorativeCircleLeft} />
            <View style={styles.decorativeCircleRight} />
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* Back Side (QR Code) */}
      <Animated.View style={[styles.card, styles.cardBack, backAnimatedStyle]}>
        <LinearGradient
          colors={['#1F2937', '#111827', '#0F0F23']}
          style={styles.cardGradient}
        >
          <View style={styles.qrContainer}>
            <Text style={styles.qrTitle}>Entry QR Code</Text>
            <View style={styles.qrCodeContainer}>
              <QRCode
                value={ticket.qrCode}
                size={180}
                backgroundColor="white"
                color="black"
              />
            </View>
            <Text style={styles.qrInstructions}>
              Show this QR code at venue entrance
            </Text>
            <Text style={styles.ticketId}>Ticket ID: {ticket.id.substring(0, 8)}</Text>
          </View>

          <TouchableOpacity onPress={flipCard} style={styles.flipBackButton}>
            <Icon name="flip-to-front" size={20} color="rgba(255,255,255,0.7)" />
            <Text style={styles.flipBackText}>Back to ticket</Text>
          </TouchableOpacity>
        </LinearGradient>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width - 32,
    height: 220,
    alignSelf: 'center',
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  cardBack: {
    position: 'absolute',
  },
  cardGradient: {
    flex: 1,
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  dateContainer: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    padding: 8,
    minWidth: 60,
  },
  dateMonth: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
  dateDay: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
  },
  dateWeekday: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.8)',
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  tierBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 4,
  },
  tierText: {
    fontSize: 10,
    fontWeight: '600',
    color: 'white',
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 8,
    fontWeight: '600',
    color: 'white',
  },
  eventInfo: {
    marginBottom: 16,
  },
  eventName: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    marginBottom: 8,
  },
  venueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  venue: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginLeft: 4,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginLeft: 4,
  },
  seatInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  seatRow: {
    alignItems: 'center',
  },
  seatLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 2,
  },
  seatValue: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  actionText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    marginLeft: 4,
    fontWeight: '500',
  },
  decorativeCircleLeft: {
    position: 'absolute',
    left: -10,
    top: '50%',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#0f0f23',
  },
  decorativeCircleRight: {
    position: 'absolute',
    right: -10,
    top: '50%',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#0f0f23',
  },
  qrContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginBottom: 20,
  },
  qrCodeContainer: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  qrInstructions: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: 8,
  },
  ticketId: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
  },
  flipBackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 8,
    borderRadius: 8,
  },
  flipBackText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginLeft: 4,
  },
});
