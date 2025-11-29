import { View, Text ,Image, StyleSheet} from 'react-native'
import React from 'react'
import ImagePath from '../constants/ImagePath.js';

const AttendanceActivity = () => {
  return (
    <View style={styles.card}>
                <Text style={styles.cardTitle}>Attendance activity</Text>
                <Image source={ImagePath.attendance} style={styles.illustration} />
                <Text style={styles.emptyText}>No Activity found.</Text>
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
    shadowOffset: { width: 0, height: 2 },
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#1e293b',
    marginBottom: 8,
  },
  illustration: { 
    width: 140, 
    height: 140, 
    alignSelf: 'center', 
    marginVertical: 20 
  },
  emptyText: { 
    textAlign: 'center', 
    color: '#64748b', 
    fontSize: 16, 
    fontWeight: '500' 
  },
})
export default AttendanceActivity