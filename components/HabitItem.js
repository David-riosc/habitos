import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const HabitItem = ({ habit, onToggle, onDelete, theme }) => {
  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      {/*Checkbox */}
      <TouchableOpacity onPress={() => onToggle(habit.id, habit.completed === 1 ? 0 : 1)}>
        <Text style={styles.checkbox}>
          {habit.completed === 1 ? '✓' : '○'}
        </Text>
      </TouchableOpacity>

      {/*Nombre del hábito */}
      <Text
        style={[
          styles.text,
          habit.completed === 1 && styles.completedText
        ]}
      >
        {habit.name}
      </Text>

      {/* Botón eliminar */}
      <TouchableOpacity onPress={() => onDelete(habit.id)}>
        <Text style={styles.delete}>✕</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HabitItem;

//Estilos dinámicos
const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 12,
      marginVertical: 5,
      borderRadius: 8,
      backgroundColor: theme === 'dark' ? '#1a1a1a' : '#ffffff',
    },
    checkbox: {
      fontSize: 20,
      marginRight: 10,
      color: theme === 'dark' ? '#ffffff' : '#000000',
    },
    text: {
      flex: 1,
      fontSize: 16,
      color: theme === 'dark' ? '#ffffff' : '#000000',
    },
    completedText: {
      textDecorationLine: 'line-through',
      color: '#888888',
    },
    delete: {
      fontSize: 18,
      color: 'red',
      marginLeft: 10,
    },
  });