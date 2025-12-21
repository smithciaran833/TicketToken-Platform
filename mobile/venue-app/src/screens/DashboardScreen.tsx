import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

interface DashboardStats {
  totalScanned: number;
  currentEvent: string;
  totalCapacity: number;
  currentAttendance: number;
  gateStatus: 'open' | 'closed' | 'restricted';
  recentScans: Array<{
    id: string;
    ticketHolder: string;
    scanTime: string;
    status: 'valid' | 'invalid' | 'duplicate';
  }>;
}

export const DashboardScreen: React.FC = ({ navigation }: any) => {
  const [stats, setStats] = useState<DashboardStats>({
    totalScanned: 247,
    currentEvent: 'Miami Electronic Music Festival',
    totalCapacity: 1000,
    currentAttendance: 247,
    gateStatus: 'open',
    recentScans: [
      { id: '1', ticketHolder: 'Alex Chen', scanTime: '2 min ago', status: 'valid' },
      { id: '2', ticketHolder: 'Maria Rodriguez', scanTime: '3 min ago', status: 'valid' },
      { id: '3', ticketHolder: 'John Smith', scanTime: '5 min ago', status: 'invalid' },
      { id: '4', ticketHolder: 'Sarah Johnson', scanTime: '7 min ago', status: 'valid' },
      { id: '5', ticketHolder: 'Mike Davis', scanTime: '9 min ago', status: 'duplicate' },
    ]
  });
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setStats(prev => ({
        ...prev,
        totalScanned: prev.totalScanned + Math.floor(Math.random() * 5),
        currentAttendance: prev.currentAttendance + Math.floor(Math.random() * 5),
      }));
      setRefreshing(false);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid': return '#10B981';
      case 'invalid': return '#EF4444';
      case 'duplicate': return '#F59E0B';
      default: return '#64748b';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'valid': return 'check-circle';
      case 'invalid': return 'error';
      case 'duplicate': return 'warning';
      default: return 'help';
    }
  };

  const attendancePercentage = (stats.currentAttendance / stats.totalCapacity) * 100;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Venue Dashboard</Text>
          <Text style={styles.eventName}>{stats.currentEvent}</Text>
        </View>
        <TouchableOpacity 
          style={styles.settingsButton}
          onPress={() => navigation.navigate('Settings')}
        >
          <Icon name="settings" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Key Stats */}
        <View style={styles.statsGrid}>
          <LinearGradient
            colors={['#3B82F6', '#2563EB']}
            style={styles.statCard}
          >
            <Icon name="people" size={32} color="#fff" />
            <Text style={styles.statNumber}>{stats.currentAttendance}</Text>
            <Text style={styles.statLabel}>Current Attendance</Text>
          </LinearGradient>

          <LinearGradient
            colors={['#10B981', '#059669']}
            style={styles.statCard}
          >
            <Icon name="qr-code-scanner" size={32} color="#fff" />
            <Text style={styles.statNumber}>{stats.totalScanned}</Text>
            <Text style={styles.statLabel}>Total Scanned</Text>
          </LinearGradient>

          <LinearGradient
            colors={['#F59E0B', '#D97706']}
            style={styles.statCard}
          >
            <Icon name="event-seat" size={32} color="#fff" />
            <Text style={styles.statNumber}>{stats.totalCapacity}</Text>
            <Text style={styles.statLabel}>Total Capacity</Text>
          </LinearGradient>

          <LinearGradient
            colors={['#8B5CF6', '#7C3AED']}
            style={styles.statCard}
          >
            <Icon name="timeline" size={32} color="#fff" />
            <Text style={styles.statNumber}>{attendancePercentage.toFixed(0)}%</Text>
            <Text style={styles.statLabel}>Capacity Used</Text>
          </LinearGradient>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity 
              style={styles.actionCard}
              onPress={() => navigation.navigate('Scanner')}
            >
              <LinearGradient
                colors={['rgba(59, 130, 246, 0.8)', 'rgba(37, 99, 235, 0.8)']}
                style={styles.actionGradient}
              >
                <Icon name="qr-code-scanner" size={32} color="#fff" />
                <Text style={styles.actionText}>Scan Tickets</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionCard}
              onPress={() => navigation.navigate('ManualEntry')}
            >
              <LinearGradient
                colors={['rgba(16, 185, 129, 0.8)', 'rgba(5, 150, 105, 0.8)']}
                style={styles.actionGradient}
              >
                <Icon name="edit" size={32} color="#fff" />
                <Text style={styles.actionText}>Manual Entry</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionCard}
              onPress={() => navigation.navigate('Reports')}
            >
              <LinearGradient
                colors={['rgba(245, 158, 11, 0.8)', 'rgba(217, 119, 6, 0.8)']}
                style={styles.actionGradient}
              >
                <Icon name="assessment" size={32} color="#fff" />
                <Text style={styles.actionText}>View Reports</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionCard}
              onPress={() => navigation.navigate('StaffManagement')}
            >
              <LinearGradient
                colors={['rgba(139, 92, 246, 0.8)', 'rgba(124, 58, 237, 0.8)']}
                style={styles.actionGradient}
              >
                <Icon name="group" size={32} color="#fff" />
                <Text style={styles.actionText}>Manage Staff</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Gate Status */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Gate Status</Text>
          <View style={styles.gateStatusCard}>
            <View style={styles.gateStatusHeader}>
              <View style={styles.gateStatusInfo}>
                <View style={[
                  styles.statusIndicator, 
                  { backgroundColor: stats.gateStatus === 'open' ? '#10B981' : '#EF4444' }
                ]} />
                <Text style={styles.gateStatusText}>
                  Gate A - {stats.gateStatus.toUpperCase()}
                </Text>
              </View>
              <TouchableOpacity style={styles.gateToggleButton}>
                <Text style={styles.gateToggleText}>
                  {stats.gateStatus === 'open' ? 'Close' : 'Open'}
                </Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.gateStatusSubtext}>
              Last updated: {new Date().toLocaleTimeString()}
            </Text>
          </View>
        </View>

        {/* Recent Scans */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Scans</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {stats.recentScans.map((scan) => (
            <View key={scan.id} style={styles.scanItem}>
              <View style={styles.scanItemLeft}>
                <Icon 
                  name={getStatusIcon(scan.status)} 
                  size={20} 
                  color={getStatusColor(scan.status)} 
                />
                <View style={styles.scanItemInfo}>
                  <Text style={styles.scanItemName}>{scan.ticketHolder}</Text>
                  <Text style={styles.scanItemTime}>{scan.scanTime}</Text>
                </View>
              </View>
              <View style={[
                styles.scanStatusBadge, 
                { backgroundColor: getStatusColor(scan.status) + '20' }
              ]}>
                <Text style={[
                  styles.scanStatusText, 
                  { color: getStatusColor(scan.status) }
                ]}>
                  {scan.status.toUpperCase()}
                </Text>
              </View>
            </View>
          ))}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  eventName: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 2,
  },
  settingsButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    width: (width - 52) / 2,
    aspectRatio: 1,
    borderRadius: 16,
    padding: 20,
    margin: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: (width - 52) / 2,
    height: 100,
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginTop: 8,
    textAlign: 'center',
  },
  gateStatusCard: {
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    borderRadius: 12,
    padding: 16,
  },
  gateStatusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  gateStatusInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  gateStatusText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  gateToggleButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  gateToggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  gateStatusSubtext: {
    fontSize: 12,
    color: '#94a3b8',
  },
  scanItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  scanItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  scanItemInfo: {
    marginLeft: 12,
  },
  scanItemName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 2,
  },
  scanItemTime: {
    fontSize: 12,
    color: '#94a3b8',
  },
  scanStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  scanStatusText: {
    fontSize: 10,
    fontWeight: '600',
  },
});
