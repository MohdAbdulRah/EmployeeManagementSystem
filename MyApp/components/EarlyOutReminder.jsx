import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';

const EarlyOutReminder = () => {
  return (
    <View style={styles.card}>
            <Text style={styles.cardTitle}>Early out reminder (1) <Text style={styles.viewAll}>View →</Text></Text>
            <View style={styles.reminderRow}>
              <View style={styles.reminderIcon}>
                <Ionicons name="time-outline" size={28} color="#fff" />
              </View>
              <View>
                <Text style={styles.reminderTime}>00 H : 03 M</Text>
                <Text style={styles.reminderLabel}>Early out time</Text>
              </View>
              <View style={styles.reminderDate}>
                <Text style={styles.reminderDay}>15 Nov,</Text>
                <Text style={styles.reminderYear}>2025</Text>
              </View>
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
  reminderRow: { flexDirection: 'row', alignItems: 'center', gap: 16, backgroundColor: '#fef3c7', padding: 16, borderRadius: 16 },
  reminderIcon: { width: 48, height: 48, backgroundColor: '#f_ROUTE', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  reminderTime: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  reminderLabel: { color: '#64748b' },
  reminderDate: { alignItems: 'flex-end' },
  reminderDay: { fontSize: 15, fontWeight: '600', color: '#1e293b' },
  reminderYear: { color: '#64748b' },
})

export default EarlyOutReminder