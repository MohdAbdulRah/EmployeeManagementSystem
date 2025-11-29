import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const MyAttendance = () => {
  return (
    <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>My Attendance</Text>
              <Text style={styles.viewAll}>View →</Text>
            </View>
            <View style={styles.attendanceGrid}>
              {[
                { label: 'Present', value: 14, color: '#10b981' },
                { label: 'Absent', value: 3, color: '#ef4444' },
                { label: 'Late In', value: 0, color: '#f59e0b' },
                { label: 'Early Out', value: 1, color: '#8b5cf6' },
                { label: 'Penalty', value: 0, color: '#64748b' },
              ].map((item, i) => (
                <View key={i} style={styles.attendanceItem}>
                  <Text style={styles.attendanceLabel}>{item.label}</Text>
                  <Text style={[styles.attendanceValue, { color: item.color }]}>{item.value}</Text>
                </View>
              ))}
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
  attendanceGrid: { gap: 12 },
  attendanceItem: { flexDirection: 'row', justifyContent: 'space-between' },
  attendanceLabel: { color: '#64748b', fontSize: 15 },
  attendanceValue: { fontSize: 18, fontWeight: 'bold' },
})
export default MyAttendance