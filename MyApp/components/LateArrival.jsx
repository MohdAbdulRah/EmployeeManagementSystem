import { View, Text ,StyleSheet,Image} from 'react-native'
import React from 'react'
import ImagePath from '../constants/ImagePath.js';

const LateArrival = () => {
  return (
    <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Late arrivals (0)</Text>
              <Text style={styles.viewAll}>View →</Text>
            </View>
            <Image
              source={ImagePath.late} // Replace with local asset if needed
              style={styles.illustration}
              resizeMode="contain"
            />
            <Text style={styles.emptyText}>No late arrival in this month.</Text>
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
  illustration: { width: 140, height: 140, alignSelf: 'center', marginVertical: 20 },
  emptyText: { textAlign: 'center', color: '#64748b', fontSize: 16, fontWeight: '500' }
})

export default LateArrival