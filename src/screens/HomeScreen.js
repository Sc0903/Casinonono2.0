import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  TextInput
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const featuredGames = [
    { id: 1, name: 'Casino', image: require('../assets/juego1.jpg') },
    { id: 2, name: 'American Roulette', image: require('../assets/juego2.jpg') },
    { id: 3, name: 'Slot Machine', image: require('../assets/juego3.jpg') },
    { id: 4, name: 'Poker', image: require('../assets/juego4.jpg') },
  ];

  const handleGamePress = (game) => {
    Alert.alert(
      '🎮 ' + game.name,
      'Este juego está disponible para jugar.',
      [{ text: 'Jugar', style: 'default' }, { text: 'Cancelar', style: 'cancel' }]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        {/* CAMBIO: Reemplazar el botón de atrás por un View vacío para balance */}
        <View style={styles.placeholder} />
        <Text style={styles.headerTitle}>Home</Text>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => navigation.navigate('Profile')}
        >
          <Ionicons name="person-circle" size={32} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Barra de búsqueda */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Buscar juegos..."
          placeholderTextColor="#000"
          style={styles.searchInput}
        />
        <Ionicons name="search" size={22} color="#000" style={styles.searchIcon} />
      </View>

      {/* Contenido principal */}
      <ScrollView style={styles.scrollContainer}>
        {/* Sección "Top" */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top</Text>
        </View>

        {/* Tarjetas de juegos */}
        <View style={styles.gamesGrid}>
          {featuredGames.map((game) => (
            <View key={game.id} style={styles.gameCard}>
              <Image source={game.image} style={styles.gameImage} resizeMode="cover" />
              <TouchableOpacity
                style={styles.playButton}
                onPress={() => handleGamePress(game)}
              >
                <Text style={styles.playButtonText}>Jugar Ahora</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

// TUS ESTILOS PERMANECEN IGUAL, SOLO AGREGA EL placeholder
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8B0000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 40,
    paddingBottom: 10,
    backgroundColor: '#800000',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  // CAMBIO: backButton lo puedes eliminar o dejar comentado
  backButton: {
    padding: 5,
  },
  // NUEVO: placeholder para balancear el header
  placeholder: {
    width: 32, // Mismo ancho que el botón de perfil
  },
  profileButton: {
    padding: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    marginHorizontal: 15,
    marginTop: 10,
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 45,
  },
  searchInput: {
    flex: 1,
    color: '#000',
    fontSize: 16,
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginLeft: 5,
  },
  scrollContainer: {
    paddingHorizontal: 10,
    marginBottom: 70,
  },
  sectionHeader: {
    marginVertical: 15,
    marginLeft: 10,
  },
  sectionTitle: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    backgroundColor: '#800000',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  gamesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gameCard: {
    width: '48%',
    backgroundColor: '#B22222',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 5,
  },
  gameImage: {
    width: '100%',
    height: 140,
  },
  playButton: {
    backgroundColor: '#32CD32',
    paddingVertical: 8,
    alignItems: 'center',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  playButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 14,
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#800000',
    paddingVertical: 10,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderTopWidth: 2,
    borderTopColor: '#FFD700',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    color: '#FFD700',
    fontSize: 12,
    marginTop: 3,
  },
});