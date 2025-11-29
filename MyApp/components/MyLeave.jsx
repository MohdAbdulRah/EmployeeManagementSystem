import { View, Text,StyleSheet } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';

const MyLeave = () => {
  return (
    <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>My Leave</Text>
              <Text style={styles.viewAllBlue}>Apply Leave →</Text>
            </View>
            <View style={styles.leaveRow}>
              <Ionicons name="calendar-outline" size={20} color="#10b981" />
              <Text style={styles.leaveType}>Casual</Text>
              <Text style={styles.leaveBalance}>14</Text>
              <Text style={styles.leaveBooked}>1</Text>
            </View>
          </View>
  )
}

const styles = StyleSheet.create({
    card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  viewAll: { color: '#3b82f6', fontSize: 14, fontWeight: '600' },
  viewAllBlue: { color: '#3b82f6', fontWeight: '600' },
  leaveRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  leaveType: { flex: 1, fontSize: 15, color: '#64748b' },
  leaveBalance: { fontSize: 22, fontWeight: 'bold', color: '#10b981' },
  leaveBooked: { fontSize: 16, color: '#64748b' },
})

export default MyLeave