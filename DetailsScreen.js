// DetailsScreen.js
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useCounter } from './CounterContext'; // Import our custom hook

export default function DetailsScreen({ navigation }) {
  const { count, decrement } = useCounter(); // Access count and decrement from context

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Details Screen</Text>
      <Text style={styles.countText}>Count: {count}</Text>
      <Button title="Decrement Count" onPress={decrement} />
      <Button
        title="Go Back to Home"
        onPress={() => navigation.goBack()}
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
