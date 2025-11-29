import { View, Text ,Image, StyleSheet} from 'react-native'
import React from 'react'
import ImagePath from '../constants/ImagePath.js';

const NoticeBoard = () => {
  return (
    <View style={styles.card}>
                <Text style={styles.cardTitle}>Notice Board (0)</Text>
                <Image source={ImagePath.notice} style={styles.illustration} />
                <Text style={styles.emptyText}>No notices at this time.</Text>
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

export default NoticeBoard