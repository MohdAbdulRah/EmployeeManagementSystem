import { View, Text, StyleSheet ,TouchableOpacity} from 'react-native'
import React from 'react'

const AttendanceCalendar = () => {
  return (
    <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Attendance Calendar</Text>
              <TouchableOpacity style={styles.helpBtn}>
                <Text style={styles.helpText}>?</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.weekDays}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <Text key={d} style={styles.weekDayText}>{d}</Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {[26,27,28,29,30,31,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22].map((day) => {
                const isCurrent = day >= 1 && day <= 22;
                const status = day === 3 || day === 5 || day === 8 || day === 18 || day === 20 ? 'absent' :
                              day === 15 ? 'early' : day >= 1 && day <= 22 ? 'present' : null;
                return (
                  <View key={day} style={styles.calendarDay}>
                    <Text style={[styles.dayText, !isCurrent && styles.dayFaded]}>{day}</Text>
                    {status && (
                      <View style={[
                        styles.dot,
                        status === 'present' && styles.dotGreen,
                        status === 'absent' && styles.dotRed,
                        status === 'early' && styles.dotBrown,
                      ]} />
                    )}
                  </View>
                );
              })}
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
  helpBtn: { width: 32, height: 32, backgroundColor: '#dbeafe', borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  helpText: { color: '#3b82f6', fontWeight: 'bold' },
  weekDays: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  weekDayText: { fontSize: 13, color: '#64748b', fontWeight: '600' },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center' },
  calendarDay: { width: 44, height: 56, justifyContent: 'center', alignItems: 'center' },
  dayText: { fontSize: 15, fontWeight: '600', color: '#1e293b' },
  dayFaded: { color: '#cbd5e1' },
  dot: { width: 8, height: 8, borderRadius: 4, marginTop: 4 },
  dotGreen: { backgroundColor: '#10b981' },
  dotRed: { backgroundColor: '#ef4444' },
  dotBrown: { backgroundColor: '#92400e' },
})

export default AttendanceCalendar