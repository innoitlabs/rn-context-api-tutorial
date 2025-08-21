// HomeScreen.js
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useCounter } from './CounterContext'; // Import our custom hook

export default function HomeScreen({ navigation }) {
  const { count, increment } = useCounter(); // Access count and increment from context

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Text style={styles.countText}>Count: {count}</Text>
      <Button title="Increment Count" onPress={increment} />
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate('Details')}
        style={styles.navigateButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  countText: {
    fontSize: 48,
    marginBottom: 30,
  },
  navigateButton: {
    marginTop: 20,
  },
});
