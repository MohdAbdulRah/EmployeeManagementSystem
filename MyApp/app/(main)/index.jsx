import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as Location from 'expo-location';
import { CameraView, useCameraPermissions } from 'expo-camera';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AntDesign from '@expo/vector-icons/AntDesign';

import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'expo-router';

// Components
import LateArrival from '../../components/LateArrival.jsx';
import MyAttendance from '../../components/MyAttendance.jsx';
import MyLeave from '../../components/MyLeave.jsx';
import AttendanceCalendar from '../../components/AttendanceCalendar.jsx';
import EarlyOutReminder from '../../components/EarlyOutReminder.jsx';
import AttendanceActivity from '../../components/AttendanceActivity.jsx';
import NoticeBoard from '../../components/NoticeBoard.jsx';

const BACKEND_URL = 'https://nontrailing-multiphase-lida.ngrok-free.dev/api/clockin/verify';
const ME_URL = 'https://nontrailing-multiphase-lida.ngrok-free.dev/api/auth/me';

export default function DashboardQ() {
  const { logout } = useAuth();
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState('overview');
  const [locationStatus, setLocationStatus] = useState('Location Retrieved');
  const [locationColor, setLocationColor] = useState('#3b82f6');
  const [isChecking, setIsChecking] = useState(false);
  const [currentTime, setCurrentTime] = useState('00:00:00');
  const [breakTime, setBreakTime] = useState('00:00:00');
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [showCamera, setShowCamera] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerAnim = useRef(new Animated.Value(-300)).current; // off-screen left

  const intervalRef = useRef(null);

  // Animate drawer
  useEffect(() => {
    Animated.timing(drawerAnim, {
      toValue: drawerOpen ? 0 : -300,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }, [drawerOpen]);

  // Fetch user profile
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        if (!token) {
          router.replace('/(login)');
          return;
        }

        const response = await axios.get(ME_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            "ngrok-skip-browser-warning": "69420"
          },
          timeout: 10000,
        });

        setUser(response.data.user);
      } catch (error) {
        console.log(error.response?.data || error.message);
        if (error.response?.status === 401) {
          await logout();
          router.replace('/(login)');
        } else {
          Alert.alert('Error', 'Could not load profile');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // Timer logic
  useEffect(() => {
    if (isClockedIn && !isOnBreak) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => incrementTime(prev));
      }, 1000);
    } else if (isOnBreak) {
      intervalRef.current = setInterval(() => {
        setBreakTime(prev => incrementTime(prev));
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isClockedIn, isOnBreak]);

  const incrementTime = (time) => {
    const [h, m, s] = time.split(':').map(Number);
    let secs = s + 1, mins = m, hrs = h;
    if (secs >= 60) { secs = 0; mins++; }
    if (mins >= 60) { mins = 0; hrs++; }
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleClockIn = async () => {
    setIsChecking(true);
    setLocationStatus('Verifying location...');

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Location access is needed');
        return;
      }

      const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      const token = await AsyncStorage.getItem('userToken');

      const res = await axios.post(BACKEND_URL, {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.data.inRange) {
        setLocationStatus('In office range');
        setLocationColor('#10b981');
        setShowCamera(true);
      } else {
        setLocationStatus(`Out of range (${res.data.distance}m)`);
        setLocationColor('#ef4444');
      }
    } catch (err) {
      Alert.alert('Error', 'Location verification failed');
      setLocationStatus('Failed');
      setLocationColor('#ef4444');
    } finally {
      setIsChecking(false);
    }
  };

  const handlePhotoTaken = () => {
    setShowCamera(false);
    setIsClockedIn(true);
    setLocationStatus('Clocked In Successfully!');
    Alert.alert('Welcome!', 'You are now clocked in.');
  };

  const handleBreak = () => {
    setIsOnBreak(prev => !prev);
    setLocationStatus(isOnBreak ? 'Back from break' : 'On Break');
  };

  const handleClockOut = () => {
    Alert.alert('Clock Out', `Total: ${currentTime}\nBreak: ${breakTime}`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Confirm',
        onPress: () => {
          setCurrentTime('00:00:00');
          setBreakTime('00:00:00');
          setIsClockedIn(false);
          setIsOnBreak(false);
          setLocationStatus('Clocked Out');
          setLocationColor('#64748b');
        }
      }
    ]);
  };

  const handleLogout = async () => {
    await logout();
    router.replace('/(login)');
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' }}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={{ marginTop: 16, color: '#64748b' }}>Loading profile...</Text>
      </View>
    );
  }

  if (showCamera) {
    return <CameraScreen onPhotoTaken={handlePhotoTaken} onCancel={() => setShowCamera(false)} />;
  }

  return (
    <LinearGradient colors={['#f8fafc', '#f1f5f9']} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuBtn} onPress={() => setDrawerOpen(true)}>
            <Ionicons name="menu" size={28} color="#1e293b" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>DashboardQ</Text>
        </View>

        {/* Drawer */}
        {drawerOpen && (
  <>
    {/* Semi-transparent overlay */}
    <TouchableOpacity 
      style={styles.drawerOverlay} 
      onPress={() => setDrawerOpen(false)}
    />

    {/* Drawer panel */}
    <Animated.View style={[styles.drawer, { left: drawerAnim }]}>
      {/* Close button */}
      <TouchableOpacity 
        style={styles.drawerCloseBtn} 
        onPress={() => setDrawerOpen(false)}
      >
        <Ionicons name="close" size={28} color="#1e293b" />
      </TouchableOpacity>

      {/* Add User (Admin only) */}
      {user?.role === 'admin' && (
        <TouchableOpacity 
          style={styles.drawerBtn} 
          onPress={() => {
            router.push('/(admin)');
            setDrawerOpen(false);
          }}
        >
          <Text style={styles.drawerBtnText}>Add User</Text>
        </TouchableOpacity>
      )}

      {/* Logout */}
      <TouchableOpacity 
        style={styles.drawerBtn} 
        onPress={() => {
          handleLogout();
          setDrawerOpen(false);
        }}
      >
        <Text style={styles.drawerBtnText}>Logout</Text>
      </TouchableOpacity>
    </Animated.View>
  </>
)}


        {/* TAB NAVIGATION */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'overview' && styles.activeTab]}
            onPress={() => setActiveTab('overview')}
          >
            <Text style={[styles.tabText, activeTab === 'overview' && styles.activeTabText]}>Overview</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'dashboard' && styles.activeTab]}
            onPress={() => setActiveTab('dashboard')}
          >
            <Text style={[styles.tabText, activeTab === 'dashboard' && styles.activeTabText]}>Dashboard</Text>
          </TouchableOpacity>

          <View
            style={[
              styles.tabIndicator,
              activeTab === 'overview' ? styles.indicatorLeft : styles.indicatorRight,
            ]}
          />
        </View>

        {/* Profile Card */}
        <View style={styles.content}>
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
              </Text>
            </View>
            <Text style={styles.name}>Welcome, {user?.name || 'User'}!</Text>
            <Text style={styles.role}>{user?.position || 'Employee'}</Text>

            <View style={styles.timingCard}>
              <Text style={styles.timingTitle}>My Timing</Text>
              <View style={styles.timeRow}>
                <View>
                  <Text style={styles.timeLabelGreen}>Current Time</Text>
                  <Text style={styles.timeValue}>{currentTime}</Text>
                </View>
                <View>
                  <Text style={styles.timeLabelRed}>Break Time</Text>
                  <Text style={styles.timeValue}>{breakTime}</Text>
                </View>
              </View>

              {!isClockedIn ? (
                <TouchableOpacity style={styles.clockInBtn} onPress={handleClockIn} disabled={isChecking}>
                  {isChecking ? <ActivityIndicator color="#fff" /> : <Text style={styles.clockInText}>CLOCK IN</Text>}
                </TouchableOpacity>
              ) : !isOnBreak ? (
                <TouchableOpacity style={styles.breakBtn} onPress={handleBreak}>
                  <Text style={styles.breakText}>TAKE BREAK</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={styles.resumeBtn} onPress={handleBreak}>
                  <Text style={styles.resumeText}>RESUME WORK</Text>
                </TouchableOpacity>
              )}

              {isClockedIn && (
                <TouchableOpacity style={styles.clockOutBtn} onPress={handleClockOut}>
                  <Text style={styles.clockOutText}>CLOCK OUT</Text>
                </TouchableOpacity>
              )}

              <View style={styles.locationRow}>
                <Ionicons name="location" size={18} color={locationColor} />
                <Text style={[styles.locationText, { color: locationColor }]}>{locationStatus}</Text>
              </View>
            </View>
          </View>

          {/* Tabs content */}
          {activeTab === 'overview' && (
            <>
              <AttendanceActivity />
              <NoticeBoard />
            </>
          )}

          {activeTab === 'dashboard' && (
            <>
              <LateArrival />
              <MyAttendance />
              <MyLeave />
              <AttendanceCalendar />
              <EarlyOutReminder />
            </>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

// CameraScreen component stays the same (unchanged)
const CameraScreen = ({ onPhotoTaken, onCancel }) => {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('front');

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  const takePicture = async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({ 
        quality: 0.8,
        skipProcessing: true 
      });
      onPhotoTaken(photo);
    } catch (e) {
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  if (!permission) return <View style={{ flex: 1, backgroundColor: 'black' }} />;
  
  if (!permission.granted) {
    return (
      <View style={{ flex: 1, backgroundColor: 'black', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: 'white', marginBottom: 20 }}>Permission needed</Text>
        <TouchableOpacity onPress={requestPermission} style={{ padding: 10, backgroundColor: '#3b82f6', borderRadius: 5 }}>
          <Text style={{ color: 'white' }}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView 
        style={{ flex: 1 }} 
        ref={cameraRef} 
        facing={facing}
      >
        <View style={{ flex: 1, justifyContent: 'flex-end', paddingBottom: 60 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 20 }}>
            <TouchableOpacity 
              onPress={onCancel} 
              style={{ backgroundColor: 'rgba(0,0,0,0.6)', padding: 15, borderRadius: 50 }}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={takePicture} 
              style={{ width: 80, height: 80, borderRadius: 40, borderWidth: 6, borderColor: 'white', backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' }}
            >
              <View style={{ width: 65, height: 65, borderRadius: 33, backgroundColor: 'white' }} />
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={toggleCameraFacing} 
              style={{ backgroundColor: 'rgba(0,0,0,0.6)', padding: 12, borderRadius: 50 }}
            >
              <Ionicons name="camera-reverse" size={28} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </CameraView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingTop: 50, 
    paddingBottom: 16,
    paddingHorizontal: 20, 
    backgroundColor: '#fff', 
    borderBottomWidth: 1, 
    borderColor: '#e2e8f0',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  headerTitle: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#1e293b',
    letterSpacing: 0.3,
  },
  menuBtn: {
    padding: 4,
  },

  // Drawer styles
  drawerOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    zIndex: 9,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '60%',
    height: '100%',
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 2, height: 0 },
    zIndex: 10,
  },
  drawerBtn: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  drawerBtnText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },

  // Tabs, profile card, etc. (keep your previous styles)
  tabContainer: { flexDirection: 'row', backgroundColor: '#fff', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 0, position: 'relative', borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabText: { fontSize: 16, fontWeight: '500', color: '#64748b' },
  activeTabText: { color: '#3b82f6', fontWeight: '700' },
  tabIndicator: { position: 'absolute', bottom: 0, height: 3, width: '50%', backgroundColor: '#3b82f6', borderTopLeftRadius: 3, borderTopRightRadius: 3 },
  indicatorLeft: { left: 0 },
  indicatorRight: { right: 0 },
  content: { padding: 20 },
  profileCard: { backgroundColor: '#fff', borderRadius: 20, padding: 20, marginBottom: 20, elevation: 4 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#3b82f6', justifyContent: 'center', alignItems: 'center', alignSelf: 'center', marginBottom: 12 },
  avatarText: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  name: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', color: '#1e293b' },
  role: { fontSize: 15, color: '#64748b', textAlign: 'center', marginBottom: 16 },
  timingCard: { backgroundColor: '#f8fafc', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#e2e8f0' },
  timingTitle: { fontSize: 16, fontWeight: '600', color: '#1e293b', marginBottom: 12 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  timeLabelGreen: { color: '#10b981', fontSize: 14, fontWeight: '600' },
  timeLabelRed: { color: '#ef4444', fontSize: 14, fontWeight: '600' },
  timeValue: { fontSize: 24, fontWeight: 'bold', color: '#1e293b', marginTop: 4 },
  clockInBtn: { backgroundColor: '#10b981', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginVertical: 12 },
  clockInText: { color: '#fff', fontSize: 18, fontWeight: 'bold', letterSpacing: 0.5 },
  breakBtn: { backgroundColor: '#f59e0b', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginVertical: 12 },
  breakText: { color: '#fff', fontSize: 18, fontWeight: 'bold', letterSpacing: 0.5 },
  resumeBtn: { backgroundColor: '#3b82f6', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginVertical: 12 },
  resumeText: { color: '#fff', fontSize: 18, fontWeight: 'bold', letterSpacing: 0.5 },
  clockOutBtn: { backgroundColor: '#ef4444', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  clockOutText: { color: '#fff', fontSize: 18, fontWeight: 'bold', letterSpacing: 0.5 },
  locationRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 10 },
  locationText: { fontSize: 15, fontWeight: '500' },
  drawerCloseBtn: {
  position: 'absolute',
  top: 20,
  right: 20,
  padding: 8,
  zIndex: 11,
},

});
