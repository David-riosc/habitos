import React, { useState, useEffect, createContext, useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './screens/HomeScreen';
import SettingsScreen from './screens/SettingsScreen';

import { iniciarDB, obtenerPreferencias } from './db/database';

import { Ionicons } from '@expo/vector-icons';

// 🔹 Crear y exportar el contexto
export const ThemeContext = createContext();
const Tab = createBottomTabNavigator();

export default function App() {
  // 🔹 Estado del tema
  const [theme, setTheme] = useState('light');

  // 🔹 Inicializar DB + cargar preferencias
  useEffect(() => {
    const setup = async () => {
      await iniciarDB();

      const prefs = await obtenerPreferencias();
      if (prefs && prefs.theme) {
        setTheme(prefs.theme);
      }
    };

    setup();
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            // 🎨 Estilo dinámico del tab bar
            tabBarStyle: {
              backgroundColor:
                theme === 'dark' ? '#1a1a1a' : '#ffffff',
            },
            tabBarActiveTintColor:
              theme === 'dark' ? '#ffffff' : '#000000',
            tabBarInactiveTintColor:
              theme === 'dark' ? '#888888' : '#888888',

            // 🔹 Íconos
            tabBarIcon: ({ color, size }) => {
              let iconName;

              if (route.name === 'Inicio') {
                iconName = 'home';
              } else if (route.name === 'Configuración') {
                iconName = 'settings';
              }

              return (
                <Ionicons name={iconName} size={size} color={color} />
              );
            },
          })}
        >
          <Tab.Screen name="Inicio" component={HomeScreen} />
          <Tab.Screen
            name="Configuración"
            component={SettingsScreen}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </ThemeContext.Provider>
  );
}
/*
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});*/
