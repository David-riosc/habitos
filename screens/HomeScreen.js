import React, {
  useState,
  useCallback,
  useContext,
} from 'react';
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

import { ThemeContext } from '../context/ThemeContext';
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

  useFocusEffect(
    useCallback(() => {
      const loadHabits = async () => {
        const data = await obtenerHabitos();
        setHabits(data);
      };

      loadHabits();
    }, [])
  );

  const handleAdd = async () => {
    if (!newHabitName.trim()) {
      Alert.alert('Error', 'Escribe un nombre');
      return;
    }

    await agregarHabito(newHabitName.trim());
    setNewHabitName('');

    const data = await obtenerHabitos();
    setHabits(data);
  };

  const handleToggle = async (id, completed) => {
    const newValue = completed === 1 ? 0 : 1;

    await cambiarEstado(id, newValue);

    const data = await obtenerHabitos();
    setHabits(data);
  };

  const handleDelete = async (id) => {
    Alert.alert('Confirmar', '¿Eliminar?', [
      { text: 'Cancelar' },
      {
        text: 'Eliminar',
        onPress: async () => {
          await eliminarHabito(id);
          const data = await obtenerHabitos();
          setHabits(data);
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Hábitos</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          value={newHabitName}
          onChangeText={setNewHabitName}
          placeholder="Nuevo hábito..."
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleAdd}
        >
          <Text style={styles.btnText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={habits}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <HabitItem
            habit={item}
            onToggle={() =>
              handleToggle(item.id, item.completed)
            }
            onDelete={() => handleDelete(item.id)}
            theme={theme}
          />
        )}
      />
    </View>
  );
};

export default HomeScreen;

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
      marginBottom: 10,
      color: theme === 'dark' ? '#fff' : '#000',
    },
    row: {
      flexDirection: 'row',
    },
    input: {
      flex: 1,
      borderWidth: 1,
      padding: 10,
    },
    button: {
      backgroundColor: 'green',
      padding: 10,
    },
    btnText: {
      color: '#fff',
    },
  });