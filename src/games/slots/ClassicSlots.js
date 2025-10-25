import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';

export default function ClassicSlots() {
  return (
    <View style={styles.container}>
      <Animatable.Text 
        animation="pulse" 
        iterationCount="infinite"
        style={styles.title}
      >
        🎰 Tragaperras Clásica
      </Animatable.Text>
      
      <View style={styles.maintenanceCard}>
        <Text style={styles.maintenanceIcon}>🔧</Text>
        <Text style={styles.maintenanceTitle}>Juego en Mantenimiento</Text>
        <Text style={styles.maintenanceText}>
          Esta tragamonedas está temporalmente en mantenimiento.
        </Text>
        <Text style={styles.maintenanceText}>
          Estamos trabajando para mejorar tu experiencia de juego.
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Próximamente...</Text>
        <Text style={styles.infoText}>• Símbolos clásicos</Text>
        <Text style={styles.infoText}>• Premios grandes</Text>
        <Text style={styles.infoText}>• Animaciones emocionantes</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 40,
    textAlign: 'center',
  },
  maintenanceCard: {
    backgroundColor: '#2a2a2a',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  maintenanceIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  maintenanceTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 15,
    textAlign: 'center',
  },
  maintenanceText: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 22,
  },
  infoBox: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 10,
    width: '100%',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 15,
    textAlign: 'center',
  },
  infoText: {
    fontSize: 14,
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
});