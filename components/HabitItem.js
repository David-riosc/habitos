import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const HabitItem = ({ habit, onToggle, onDelete, theme }) => {
  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onToggle}>
        <Text>
          {habit.completed === 1 ? '✓' : '○'}
        </Text>
      </TouchableOpacity>

      <Text
        style={[
          styles.text,
          habit.completed === 1 && styles.done,
        ]}
      >
        {habit.name}
      </Text>

      <TouchableOpacity onPress={onDelete}>
        <Text style={styles.delete}>✕</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HabitItem;

const getStyles = (theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      padding: 10,
      backgroundColor:
        theme === 'dark' ? '#2d2d2d' : '#fff',
    },
    text: {
      flex: 1,
      marginLeft: 10,
      color: theme === 'dark' ? '#fff' : '#000',
    },
    done: {
      textDecorationLine: 'line-through',
    },
    delete: {
      color: 'red',
    },
  });