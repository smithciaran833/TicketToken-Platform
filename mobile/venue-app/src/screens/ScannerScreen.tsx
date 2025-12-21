import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Vibration,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { RNCamera } from 'react-native-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { validateTicket } from '../services/ticketValidation';

const { width, height } = Dimensions.get('window');

export const ScannerScreen: React.FC = ({ navigation }: any) => {
  const [scanning, setScanning] = useState(true);
  const [lastScan, setLastScan] = useState<string | null>(null);
  const [flashMode, setFlashMode] = useState(RNCamera.Constants.FlashMode.off);
  const [validationCount, setValidationCount] = useState(0);
  
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const cameraRef = useRef<RNCamera>(null);

  const onBarCodeRead = async (scanResult: any) => {
    if (!scanning || scanResult.data === lastScan) return;
    
    setScanning(false);
    setLastScan(scanResult.data);
    
    try {
      // Haptic feedback
      Vibration.vibrate(100);
      
      // Visual feedback animation
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();

      const validation = await validateTicket(scanResult.data);
      
      if (validation.valid) {
        // Success feedback
        Animated.sequence([
          Animated.timing(fadeAnim, {
            toValue: 0.3,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          }),
        ]).start();
        
        // Success vibration pattern
        Vibration.vibrate([100, 100, 100]);
        
        setValidationCount(prev => prev + 1);
        showValidationResult(validation);
      } else {
        // Error feedback
        Animated.sequence([
          Animated.timing(fadeAnim, {
            toValue: 0.3,
            duration: 50,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 50,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAnim, {
            toValue: 0.3,
            duration: 50,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 50,
            useNativeDriver: true,
          }),
        ]).start();
        
        // Error vibration
        Vibration.vibrate(1000);
        Alert.alert('Invalid Ticket', validation.reason, [
          { text: 'OK', onPress: () => resumeScanning() }
        ]);
        return;
      }
    } catch (error) {
      Alert.alert('Validation Error', 'Failed to validate ticket. Please try again.', [
        { text: 'OK', onPress: () => resumeScanning() }
      ]);
      return;
    }
    
    // Resume scanning after delay
    setTimeout(() => {
      resumeScanning();
    }, 2000);
  };

  const resumeScanning = () => {
    setScanning(true);
    setLastScan(null);
  };

  const showValidationResult = (validation: any) => {
    const message = `✅ VALID TICKET\n\nEvent: ${validation.eventName}\nTier: ${validation.tier}\nSeat: ${validation.seatInfo}\nHolder: ${validation.holderName || 'N/A'}`;
    
    Alert.alert('Valid Ticket', message, [
      { text: 'Continue Scanning', onPress: () => resumeScanning() },
      { text: 'View Details', onPress: () => navigation.navigate('TicketDetails', { validation }) }
    ]);
  };

  const toggleFlash = () => {
    setFlashMode(
      flashMode === RNCamera.Constants.FlashMode.off
        ? RNCamera.Constants.FlashMode.torch
        : RNCamera.Constants.FlashMode.off
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ticket Scanner</Text>
        <View style={styles.validationCounter}>
          <Text style={styles.counterText}>{validationCount}</Text>
        </View>
      </View>

      {/* Camera View */}
      <Animated.View style={[styles.cameraContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <RNCamera
          ref={cameraRef}
          style={styles.camera}
          onBarCodeRead={onBarCodeRead}
          barCodeTypes={[RNCamera.Constants.BarCodeType.qr]}
          captureAudio={false}
          flashMode={flashMode}
          androidCameraPermissionOptions={{
            title: 'Permission to use camera',
            message: 'We need your permission to use your camera to scan QR codes',
            buttonPositive: 'OK',
            buttonNegative: 'Cancel',
          }}
        >
          <View style={styles.overlay}>
            {/* Scanning Area */}
            <View style={styles.scanArea}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
              
              {/* Scanning Line Animation */}
              {scanning && (
                <Animated.View style={styles.scanLine} />
              )}
            </View>
            
            {/* Instructions */}
            <View style={styles.instructionsContainer}>
              <Text style={styles.instructions}>
                {scanning ? 'Point camera at QR code' : 'Validating...'}
              </Text>
              <Text style={styles.subInstructions}>
                Align the QR code within the frame
              </Text>
            </View>
            
            {/* Processing Indicator */}
            {!scanning && (
              <View style={styles.processingIndicator}>
                <Animated.View style={[styles.processingSpinner, {
                  transform: [{
                    rotate: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0deg', '360deg']
                    })
                  }]
                }]} />
                <Text style={styles.processingText}>Validating...</Text>
              </View>
            )}
          </View>
        </RNCamera>
      </Animated.View>

      {/* Control Panel */}
      <View style={styles.controlPanel}>
        <TouchableOpacity 
          style={styles.controlButton}
          onPress={toggleFlash}
        >
          <Icon 
            name={flashMode === RNCamera.Constants.FlashMode.torch ? "flash-on" : "flash-off"} 
            size={24} 
            color="#fff" 
          />
          <Text style={styles.controlText}>Flash</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.controlButton, styles.manualButton]}
          onPress={() => navigation.navigate('ManualEntry')}
        >
          <Icon name="keyboard" size={24} color="#fff" />
          <Text style={styles.controlText}>Manual</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.controlButton}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Icon name="dashboard" size={24} color="#fff" />
          <Text style={styles.controlText}>Dashboard</Text>
        </TouchableOpacity>
      </View>

      {/* Status Bar */}
      <View style={styles.statusBar}>
        <View style={styles.statusItem}>
          <Icon name="wifi" size={16} color="#10B981" />
          <Text style={styles.statusText}>Online</Text>
        </View>
        <View style={styles.statusItem}>
          <Icon name="verified" size={16} color="#3B82F6" />
          <Text style={styles.statusText}>Gate A</Text>
        </View>
        <View style={styles.statusItem}>
          <Icon name="schedule" size={16} color="#F59E0B" />
          <Text style={styles.statusText}>{new Date().toLocaleTimeString()}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  validationCounter: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 40,
    alignItems: 'center',
  },
  counterText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  scanArea: {
    width: 250,
    height: 250,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#3B82F6',
    borderWidth: 4,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  scanLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#3B82F6',
  },
  instructionsContainer: {
    position: 'absolute',
    bottom: 100,
    alignItems: 'center',
  },
  instructions: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  subInstructions: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    textAlign: 'center',
  },
  processingIndicator: {
    position: 'absolute',
    alignItems: 'center',
  },
  processingSpinner: {
    width: 40,
    height: 40,
    borderWidth: 3,
    borderColor: 'rgba(59,130,246,0.3)',
    borderTopColor: '#3B82F6',
    borderRadius: 20,
    marginBottom: 12,
  },
  processingText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  controlPanel: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  controlButton: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
    minWidth: 80,
  },
  manualButton: {
    backgroundColor: 'rgba(59,130,246,0.3)',
  },
  controlText: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
    backgroundColor: 'rgba(0,0,0,0.9)',
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    marginLeft: 4,
  },
});
