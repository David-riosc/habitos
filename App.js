import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './screens/HomeScreen';
import SettingsScreen from './screens/SettingsScreen';

import {
  iniciarDB,
  obtenerPreferencias,
} from './db/database';

import { ThemeContext } from './context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  const [theme, setTheme] = useState('light');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const setup = async () => {
      await iniciarDB();

      const prefs = await obtenerPreferencias();
      if (prefs && prefs.theme) {
        setTheme(prefs.theme);
      }

      setIsReady(true);
    };

    setup();
  }, []);

  // 🔥 EVITA QUE LA APP CRASHEE
  if (!isReady) return null;

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarStyle: {
              backgroundColor:
                theme === 'dark' ? '#1a1a1a' : '#ffffff',
            },
            tabBarActiveTintColor:
              theme === 'dark' ? '#ffffff' : '#000000',
            tabBarInactiveTintColor: '#888',

            tabBarIcon: ({ color, size }) => {
              let iconName;

              if (route.name === 'Inicio') {
                iconName = 'home';
              } else {
                iconName = 'settings';
              }

              return (
                <Ionicons
                  name={iconName}
                  size={size}
                  color={color}
                />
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