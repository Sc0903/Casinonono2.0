import "react-native-gesture-handler";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";

// Pantallas principales
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import GamesScreen from "../screens/GamesScreen";
import SlotsScreen from "../screens/SlotsScreen";
import TransferScreen from "../screens/TransferScreen";
import SupportScreen from "../screens/SupportScreen";
import IdentityVerificationScreen from "../screens/IdentityVerificationScreen";

// Juegos - Tragamonedas
import ClassicSlots from "../games/slots/ClassicSlots";
import FruitSlots from "../games/slots/FruitSlots";
import DiamondSlots from "../games/slots/DiamondSlots";
import LuckySevenSlots from "../games/slots/LuckySevenSlots";
import AnimalSlots from "../games/slots/AnimalSlots";

// Juegos - Cartas
import Blackjack from "../games/cards/Blackjack";

// Juegos - Ruleta
import Roulette from "../games/roulette/Roulette";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const getTabIcon = (routeName, focused) => {
  const iconConfig = {
    "Inicio": { focused: "home", outline: "home-outline" },
    "Juegos": { focused: "game-controller", outline: "game-controller-outline" },
    "Tragamonedas": { focused: "dice", outline: "dice-outline" },
    "Transferir": { focused: "cash", outline: "cash-outline" },
    "Soporte": { focused: "help-circle", outline: "help-circle-outline" },
  };
  
  const icons = iconConfig[routeName];
  return icons ? (focused ? icons.focused : icons.outline) : "help";
};

function GamesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="GamesMain" 
        component={GamesScreen}
        options={{ headerShown: false }}
      />
      {/* Tragamonedas */}
      <Stack.Screen 
        name="ClassicSlots" 
        component={ClassicSlots}
        options={{ title: "🎰 Tragaperras Clásica" }}
      />
      <Stack.Screen 
        name="FruitSlots" 
        component={FruitSlots}
        options={{ title: "🍓 Tragaperras de Frutas" }}
      />
      <Stack.Screen 
        name="DiamondSlots" 
        component={DiamondSlots}
        options={{ title: "💎 Tragaperras de Diamantes" }}
      />
      <Stack.Screen 
        name="LuckySevenSlots" 
        component={LuckySevenSlots}
        options={{ title: "🍀 Lucky 7 Slots" }}
      />
      <Stack.Screen 
        name="AnimalSlots" 
        component={AnimalSlots}
        options={{ title: "🐘 Safari Slots" }}
      />
      {/* Cartas */}
      <Stack.Screen 
        name="Blackjack" 
        component={Blackjack}
        options={{ title: "♠️ Blackjack ♣️" }}
      />
      {/* Ruleta */}
      <Stack.Screen 
        name="Roulette" 
        component={Roulette}
        options={{ title: "🎡 Ruleta Europea" }}
      />
    </Stack.Navigator>
  );
}

function SlotsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="SlotsMain" 
        component={SlotsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="ClassicSlots" 
        component={ClassicSlots}
        options={{ title: "🎰 Tragaperras Clásica" }}
      />
      <Stack.Screen 
        name="FruitSlots" 
        component={FruitSlots}
        options={{ title: "🍓 Tragaperras de Frutas" }}
      />
      <Stack.Screen 
        name="DiamondSlots" 
        component={DiamondSlots}
        options={{ title: "💎 Tragaperras de Diamantes" }}
      />
      <Stack.Screen 
        name="LuckySevenSlots" 
        component={LuckySevenSlots}
        options={{ title: "🍀 Lucky 7 Slots" }}
      />
      <Stack.Screen 
        name="AnimalSlots" 
        component={AnimalSlots}
        options={{ title: "🐘 Safari Slots" }}
      />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const iconName = getTabIcon(route.name, focused);
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#FFD700",
        tabBarInactiveTintColor: "#888888",
        tabBarStyle: {
          backgroundColor: "#1a1a1a",
          borderTopWidth: 1,
          borderTopColor: "#333333",
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "500",
        },
        headerStyle: {
          backgroundColor: "#1a1a1a",
        },
        headerTintColor: "#FFD700",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      })}
    >
      <Tab.Screen name="Inicio" component={HomeScreen} />
      <Tab.Screen name="Juegos" component={GamesStack} />
      <Tab.Screen name="Tragamonedas" component={SlotsStack} />
      <Tab.Screen name="Transferir" component={TransferScreen} />
      <Tab.Screen name="Soporte" component={SupportScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#1a1a1a",
          },
          headerTintColor: "#FFD700",
          headerTitleStyle: {
            fontWeight: "bold",
          },
          cardStyle: {
            backgroundColor: "#1a1a1a",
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
            title: "Verificación de Identidad",
            headerBackTitle: "Atrás",
          }}
        />
        <Stack.Screen 
          name="Main" 
          component={MainTabs}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}