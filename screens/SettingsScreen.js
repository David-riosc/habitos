import React, {
  useState,
  useEffect,
  useContext,
} from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

import { ThemeContext } from '../context/ThemeContext';
import {
  obtenerPreferencias,
  guardarPreferencia,
} from '../db/database';

const SettingsScreen = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const [isDarkMode, setIsDarkMode] = useState(false);

  const styles = getStyles(theme);

  useEffect(() => {
    const load = async () => {
      const prefs = await obtenerPreferencias();
      if (prefs) {
        setIsDarkMode(prefs.theme === 'dark');
      }
    };

    load();
  }, []);

  const handleChange = async (value) => {
    setIsDarkMode(value);

    const newTheme = value ? 'dark' : 'light';
    setTheme(newTheme);

    await guardarPreferencia(newTheme, 1, 'default');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuración</Text>

      <View style={styles.row}>
        <Text style={styles.text}>Modo oscuro</Text>
        <Switch
          value={isDarkMode}
          onValueChange={handleChange}
        />
      </View>
    </View>
  );
};

export default SettingsScreen;

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      backgroundColor:
        theme === 'dark' ? '#1a1a1a' : '#f5f5f5',
    },
    title: {
      fontSize: 22,
      marginBottom: 20,
      color: theme === 'dark' ? '#fff' : '#000',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    text: {
      color: theme === 'dark' ? '#fff' : '#000',
    },
  });