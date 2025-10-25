import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert
} from 'react-native';

export default function SlotsScreen({ navigation }) {
  const slotsGames = [
    { 
      id: 1, 
      name: 'Tragaperras Clásica', 
      icon: '🎰', 
      description: 'Símbolos clásicos y premios grandes',
      theme: 'Clásico',
      component: 'ClassicSlots'
    },
    { 
      id: 2, 
      name: 'Tragaperras de Frutas', 
      icon: '🍓', 
      description: 'Frutas coloridas y giros divertidos',
      theme: 'Frutas',
      component: 'FruitSlots'
    },
    { 
      id: 3, 
      name: 'Tragaperras de Diamantes', 
      icon: '💎', 
      description: 'Gemas brillantes y riquezas',
      theme: 'Lujo',
      component: 'DiamondSlots'
    },
    { 
      id: 4, 
      name: 'Lucky 7 Slots', 
      icon: '🍀', 
      description: 'Suerte y jackpots progresivos',
      theme: 'Suerte',
      component: 'LuckySevenSlots'
    },
    { 
      id: 5, 
      name: 'Safari Slots', 
      icon: '🐘', 
      description: 'Aventura salvaje con animales',
      theme: 'Aventura',
      component: 'AnimalSlots'
    },
  ];

  const handleGamePress = (game) => {
    Alert.alert(
      '🔧 Juego en Mantenimiento',
      `${game.name} está temporalmente en mantenimiento.\n\nEstamos trabajando para mejorar tu experiencia.`,
      [{ text: 'Entendido' }]
    );
  };

  return (
    <View style={styles.background}>
      <ScrollView style={styles.container}>
        <Text style={styles.title}>🎰 Tragamonedas</Text>
        <Text style={styles.subtitle}>Próximamente disponibles</Text>
        
        <View style={styles.slotsContainer}>
          {slotsGames.map((game) => (
            <TouchableOpacity 
              key={game.id} 
              style={styles.slotCard}
              onPress={() => handleGamePress(game)}
            >
              <Text style={styles.slotIcon}>{game.icon}</Text>
              <Text style={styles.slotName}>{game.name}</Text>
              <Text style={styles.slotTheme}>Tema: {game.theme}</Text>
              <Text style={styles.slotStatus}>🔧 EN MANTENIMIENTO</Text>
              <Text style={styles.slotDescription}>{game.description}</Text>
              <View style={styles.maintenanceButton}>
                <Text style={styles.maintenanceButtonText}>EN DESARROLLO</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>🚧 Estado del Sistema</Text>
          <Text style={styles.infoText}>
            • Todas las tragamonedas en mantenimiento{'\n'}
            • Mejoras en progreso{'\n'}
            • Próximamente disponibles{'\n'}
            • Agradecemos tu comprensión
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  container: {
    flex: 1,
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#CCCCCC',
    textAlign: 'center',
    marginBottom: 30,
  },
  slotsContainer: {
    marginBottom: 20,
  },
  slotCard: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#333',
  },
  slotIcon: {
    fontSize: 50,
    marginBottom: 10,
  },
  slotName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 5,
  },
  slotTheme: {
    fontSize: 14,
    color: '#CCCCCC',
    marginBottom: 5,
  },
  slotStatus: {
    fontSize: 12,
    color: '#FF6B6B',
    fontWeight: 'bold',
    marginBottom: 10,
    backgroundColor: '#333',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  slotDescription: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
    marginBottom: 15,
  },
  maintenanceButton: {
    backgroundColor: '#666',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  maintenanceButtonText: {
    color: '#CCC',
    fontSize: 12,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  infoTitle: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    color: 'white',
    fontSize: 14,
    lineHeight: 20,
  },
});