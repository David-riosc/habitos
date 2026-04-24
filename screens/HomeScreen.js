import React, { useState, useCallback, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { ThemeContext } from '../App';
import {
  obtenerHabitos,
  agregarHabito,
  cambiarEstado,
  eliminarHabito,
} from '../db/database';

import HabitItem from '../components/HabitItem';

const HomeScreen = () => {
  const { theme } = useContext(ThemeContext);

  const [habits, setHabits] = useState([]);
  const [newHabitName, setNewHabitName] = useState('');

  const styles = getStyles(theme);

  // Cargar hábitos cada vez que entras a la pantalla
  useFocusEffect(
    useCallback(() => {
      const loadHabits = async () => {
        const data = await obtenerHabitos();
        setHabits(data);
      };

      loadHabits();
    }, [])
  );

  //Agregar hábito
  const handleAdd = async () => {
    if (!newHabitName.trim()) {
      Alert.alert('Error', 'Escribe un nombre para el hábito');
      return;
    }

    await agregarHabito(newHabitName.trim());
    setNewHabitName('');

    const data = await obtenerHabitos();
    setHabits(data);
  };

  // cambiar estado
  const handleToggle = async (id, completed) => {
    const newValue = completed === 1 ? 0 : 1;

    await cambiarEstado(id, newValue);

    const data = await obtenerHabitos();
    setHabits(data);
  };

  //Eliminar habito
  const handleDelete = async (id) => {
    Alert.alert(
      'Confirmar',
      '¿Eliminar este hábito?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await eliminarHabito(id);

            const data = await obtenerHabitos();
            setHabits(data);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Hábitos</Text>

      {/* Input + botón */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nuevo hábito..."
          placeholderTextColor="#888"
          value={newHabitName}
          onChangeText={setNewHabitName}
        />

        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      {/*Lista */}
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <HabitItem
            habit={item}
            onToggle={() => handleToggle(item.id, item.completed)}
            onDelete={() => handleDelete(item.id)}
            theme={theme}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No hay hábitos aún</Text>
        }
      />
    </View>
  );
};

export default HomeScreen;

// Estilos dinámicos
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
      marginBottom: 10,
      color: theme === 'dark' ? '#ffffff' : '#333333',
    },
    inputContainer: {
      flexDirection: 'row',
      marginBottom: 10,
    },
    input: {
      flex: 1,
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 6,
      padding: 10,
      color: theme === 'dark' ? '#fff' : '#000',
    },
    addButton: {
      marginLeft: 8,
      backgroundColor: '#4CAF50',
      paddingHorizontal: 12,
      justifyContent: 'center',
      borderRadius: 6,
    },
    addButtonText: {
      color: '#fff',
      fontWeight: 'bold',
    },
    empty: {
      marginTop: 20,
      textAlign: 'center',
      color: '#888',
    },
  });