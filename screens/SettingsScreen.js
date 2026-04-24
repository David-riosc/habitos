import React, { useState, useEffect, useContext } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

import { ThemeContext } from '../App';
import { obtenerPreferencias, guardarPreferencia } from '../db/database';

const SettingsScreen = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const [isDarkMode, setIsDarkMode] = useState(false);

  const styles = getStyles(theme);

  //Cargar preferencias al entrar
  useEffect(() => {
    const loadPreferences = async () => {
      const result = await obtenerPreferencias();

      if (result && result.theme) {
        setIsDarkMode(result.theme === 'dark');
      }
    };

    loadPreferences();
  }, []);

  //Cambiar tema
  const handleThemeChange = async (value) => {
    setIsDarkMode(value);

    const newTheme = value ? 'dark' : 'light';

    setTheme(newTheme);

    await guardarPreferencia(newTheme, 1, 'default');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuración</Text>

      <View style={styles.row}>
        <Text style={styles.text}>Modo Oscuro</Text>

        <Switch
          value={isDarkMode}
          onValueChange={handleThemeChange}
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={isDarkMode ? '#ffffff' : '#f4f3f4'}
        />
      </View>
    </View>
  );
};

export default SettingsScreen;

//Estilos dinámicos
const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: theme === 'dark' ? '#1a1a1a' : '#f5f5f5',
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 20,
      color: theme === 'dark' ? '#ffffff' : '#333333',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    text: {
      fontSize: 16,
      color: theme === 'dark' ? '#ffffff' : '#333333',
    },
  });