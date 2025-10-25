// App.js - Barra de tabs más arriba
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

// Importar pantallas
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import GamesScreen from './src/screens/GamesScreen';
import SlotsScreen from './src/screens/SlotsScreen';
import TransferScreen from './src/screens/TransferScreen';
import SupportScreen from './src/screens/SupportScreen';
import IdentityVerificationScreen from './src/screens/IdentityVerificationScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import EditProfileScreen from './src/screens/EditProfileScreen'; // AÑADIR ESTA LÍNEA

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Configuración de íconos para las tabs
const getTabIcon = (routeName, focused) => {
  const iconConfig = {
    'Inicio': { focused: 'home', outline: 'home-outline' },
    'Juegos': { focused: 'game-controller', outline: 'game-controller-outline' },
    'Tragamonedas': { focused: 'game-controller', outline: 'game-controller-outline' },
    'Transferir': { focused: 'cash', outline: 'cash-outline' },
    'Soporte': { focused: 'help-circle', outline: 'help-circle-outline' },
  };
  
  const icons = iconConfig[routeName];
  return icons ? (focused ? icons.focused : icons.outline) : 'help';
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const iconName = getTabIcon(route.name, focused);
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FFD700',
        tabBarInactiveTintColor: '#888888',
        tabBarStyle: {
          backgroundColor: '#1a1a1a',
          borderTopWidth: 1,
          borderTopColor: '#333333',
          paddingBottom: 9,
          paddingTop: 7,
          height: 110,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: -2,
          },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginBottom: 2,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Inicio" 
        component={HomeScreen}
        options={{ title: 'Inicio' }}
      />
      <Tab.Screen 
        name="Juegos" 
        component={GamesScreen}
        options={{ title: 'Juegos' }}
      />
      <Tab.Screen 
        name="Tragamonedas" 
        component={SlotsScreen}
        options={{ title: 'Tragamonedas' }}
      />
      <Tab.Screen 
        name="Transferir" 
        component={TransferScreen}
        options={{ title: 'Transferir' }}
      />
      <Tab.Screen 
        name="Soporte" 
        component={SupportScreen}
        options={{ title: 'Soporte' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1a1a1a',
          },
          headerTintColor: '#FFD700',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          cardStyle: {
            backgroundColor: '#1a1a1a',
          },
        }}
      >
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="IdentityVerification" 
          component={IdentityVerificationScreen}
          options={{ 
            title: 'Verificación de Identidad',
            headerBackTitle: 'Atrás',
          }}
        />
        <Stack.Screen 
          name="Main" 
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={{ headerShown: false }}
        />
        {/* AÑADIR ESTA PANTALLA NUEVA */}
        <Stack.Screen 
          name="EditProfile" 
          component={EditProfileScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}