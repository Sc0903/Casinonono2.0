import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';

export default function GamesScreen({ navigation }) {
  const games = [
    // Tragamonedas
    { 
      id: 1, 
      name: 'Tragaperras Clásica', 
      icon: '🎰', 
      category: 'Tragamonedas',
      component: 'ClassicSlots'
    },
    { 
      id: 2, 
      name: 'Tragaperras de Frutas', 
      icon: '🍓', 
      category: 'Tragamonedas',
      component: 'FruitSlots'
    },
    { 
      id: 3, 
      name: 'Tragaperras de Diamantes', 
      icon: '💎', 
      category: 'Tragamonedas',
      component: 'DiamondSlots'
    },
    { 
      id: 4, 
      name: 'Lucky 7 Slots', 
      icon: '🍀', 
      category: 'Tragamonedas',
      component: 'LuckySevenSlots'
    },
    { 
      id: 5, 
      name: 'Safari Slots', 
      icon: '🐘', 
      category: 'Tragamonedas',
      component: 'AnimalSlots'
    },
    // Cartas
    { 
      id: 6, 
      name: 'Blackjack', 
      icon: '♠️', 
      category: 'Cartas',
      component: 'Blackjack'
    },
    // Ruleta
    { 
      id: 7, 
      name: 'Ruleta Europea', 
      icon: '🎡', 
      category: 'Ruleta',
      component: 'Roulette'
    },
  ];

  const handleGamePress = (game) => {
    navigation.navigate(game.component);
  };

  const getGamesByCategory = () => {
    const categories = {};
    games.forEach(game => {
      if (!categories[game.category]) {
        categories[game.category] = [];
      }
      categories[game.category].push(game);
    });
    return categories;
  };

  const gamesByCategory = getGamesByCategory();

  return (
    <View style={styles.background}>
      <ScrollView style={styles.container}>
        <Text style={styles.title}>🎲 7 Juegos Disponibles</Text>
        <Text style={styles.subtitle}>Juegos locales con animaciones</Text>
        
        {Object.keys(gamesByCategory).map(category => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category}</Text>
            <View style={styles.gamesContainer}>
              {gamesByCategory[category].map((game) => (
                <TouchableOpacity 
                  key={game.id} 
                  style={styles.gameCard}
                  onPress={() => handleGamePress(game)}
                >
                  <Text style={styles.gameIcon}>{game.icon}</Text>
                  <Text style={styles.gameName}>{game.name}</Text>
                  <Text style={styles.gameDescription}>
                    {game.category === 'Tragamonedas' ? 'Giros emocionantes' :
                     game.category === 'Cartas' ? 'Estrategia y suerte' :
                     'Giros de la fortuna'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>✨ Características</Text>
          <Text style={styles.infoText}>
            • 5 Tragamonedas diferentes{'\n'}
            • Blackjack completo{'\n'}
            • Ruleta Europea{'\n'}
            • Animaciones fluidas{'\n'}
            • Balance inicial: $1000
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
  categorySection: {
    marginBottom: 25,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 15,
    paddingLeft: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FFD700',
  },
  gamesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gameCard: {
    width: '48%',
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#333',
  },
  gameIcon: {
    fontSize: 35,
    marginBottom: 10,
  },
  gameName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 5,
    textAlign: 'center',
  },
  gameDescription: {
    fontSize: 10,
    color: '#888888',
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FFD700',
  },
  infoTitle: {
    color: '#FFD700',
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