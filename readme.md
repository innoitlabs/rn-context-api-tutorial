### Step 1: Project Setup

First, create a new Expo project using a blank template.

```bash
npx create-expo-app rn-context-api-tutorial --template blank
cd rn-context-api-tutorial
```

### Step 2: Install Dependencies

Next, install the React Navigation libraries.

```bash
npm install @react-navigation/native @react-navigation/stack react-native-screens react-native-safe-area-context
```

### Step 3: File Structure

Your project structure should look like this:

```
rn-context-api-tutorial/
├── App.js
├── CounterContext.js
├── HomeScreen.js
├── DetailsScreen.js
├── package.json
├── app.json
├── babel.config.js
└── ... (other Expo files)
```

### Step 4: Full Example Code for Each File

**`CounterContext.js`**
```javascript
// CounterContext.js
import React, { createContext, useState, useContext } from 'react';

// 1. Create the Context
// createContext returns a Context object. Components can consume it to read context values.
const CounterContext = createContext();

// 2. Create a Provider Component
// The Provider component makes the context value available to all its children.
export const CounterProvider = ({ children }) => {
  const [count, setCount] = useState(0); // Global state for the counter

  // Function to increment the count
  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  // Function to decrement the count
  const decrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  // The value prop of the Provider will be accessible to all consumers
  // We expose 'count', 'increment', and 'decrement' functions.
  return (
    <CounterContext.Provider value={{ count, increment, decrement }}>
      {children}
    </CounterContext.Provider>
  );
};

// 3. Create a custom hook to use the Counter Context
// This hook simplifies consuming the context in functional components.
export const useCounter = () => {
  const context = useContext(CounterContext); // useContext hook reads the context value
  // Throw an error if the hook is used outside of a CounterProvider
  if (context === undefined) {
    throw new Error('useCounter must be used within a CounterProvider');
  }
  return context; // Returns { count, increment, decrement }
};
```

**`HomeScreen.js`**
```javascript
// HomeScreen.js
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useCounter } from './CounterContext'; // Import our custom hook to access context

export default function HomeScreen({ navigation }) {
  // Use the custom hook to get the global count and the increment function
  const { count, increment } = useCounter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Text style={styles.countText}>Count: {count}</Text>
      {/* Button to increment the global count */}
      <Button title="Increment Count" onPress={increment} />
      {/* Button to navigate to the Details screen */}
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
```

**`DetailsScreen.js`**
```javascript
// DetailsScreen.js
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useCounter } from './CounterContext'; // Import our custom hook to access context

export default function DetailsScreen({ navigation }) {
  // Use the custom hook to get the global count and the decrement function
  const { count, decrement } = useCounter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Details Screen</Text>
      <Text style={styles.countText}>Count: {count}</Text>
      {/* Button to decrement the global count */}
      <Button title="Decrement Count" onPress={decrement} />
      {/* Button to navigate back to the previous screen */}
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
```

**`App.js`**
```javascript
// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { CounterProvider } from './CounterContext'; // Import the CounterProvider
import HomeScreen from './HomeScreen';
import DetailsScreen from './DetailsScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    // Wrap the entire navigation stack with the CounterProvider
    // This makes the context (count, increment, decrement) available to all screens within the stack
    <CounterProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
          <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Details' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </CounterProvider>
  );
}
```

### Step 5: Explanation of How Context API Works in This App

1.  **`createContext()` (in `CounterContext.js`)**: We first create a `CounterContext` object. This object will hold the shared data and functions.
2.  **`CounterProvider` (in `CounterContext.js`)**: This is a React component that wraps the part of your application that needs access to the shared state.
    *   It holds the actual global state (`count`) using `useState`.
    *   It defines the functions (`increment`, `decrement`) that modify this global state.
    *   It passes the `count` and these functions down to its children via its `value` prop.
3.  **Wrapping the App (in `App.js`)**: We wrap the `NavigationContainer` (which contains all our screens) with `CounterProvider`. This ensures that `HomeScreen` and `DetailsScreen` (and any other screen in this navigation stack) can access the `CounterContext`.
4.  **`useContext()` (in `HomeScreen.js` and `DetailsScreen.js`)**: This hook is used within functional components to "consume" the context.
    *   By calling `useContext(CounterContext)`, a component can directly access the `value` provided by the nearest `CounterProvider` above it in the component tree.
    *   This eliminates the need to pass `count`, `increment`, and `decrement` as props through multiple levels of components (known as "prop drilling").
5.  **`useCounter` Custom Hook (in `CounterContext.js`)**: This is a best practice. Instead of directly calling `useContext(CounterContext)` in every component, we create a custom hook `useCounter`. This makes the code cleaner and allows us to add checks (like ensuring the hook is used within the `Provider`).

### Step 6: Teaching Notes + Practice Task

**What is Context API?**

The React Context API provides a way to pass data through the component tree without having to pass props down manually at every level. It's designed to share data that can be considered "global" for a tree of React components, such as the current authenticated user, theme, or, in our case, a counter value.

**Context API vs. Prop Drilling**

*   **Prop Drilling**: This is when you pass data from a parent component down to a deeply nested child component by passing it through intermediate components that don't actually need the data themselves. This can make your code harder to read and maintain.
*   **Context API**: Solves prop drilling by allowing you to "provide" data at a higher level in the component tree and "consume" it directly in any child component, regardless of how deep it is.

**How `createContext`, `Provider`, and `useContext` Work Together**

1.  **`createContext`**: Creates the "context" object. Think of it as a channel for data.
2.  **`Provider`**: The component that "provides" the data. You wrap the components that need access to the context with the `Provider`, and you pass the data via its `value` prop.
3.  **`useContext`**: The hook used by components to "consume" the data from the context. It allows a functional component to read the current context value.

**Common Mistakes**

*   **Forgetting to wrap the app (or relevant part) in the `Provider`**: If a component tries to `useContext` but there's no `Provider` above it in the tree, it will throw an error.
*   **Not passing a `value` to the `Provider`**: The `Provider` must have a `value` prop, which is the actual data you want to share.
*   **Misusing `useContext`**: Remember that `useContext` takes the *context object* (e.g., `CounterContext`), not the `Provider` component.
*   **Overusing Context**: Context is great for "global" data, but it's not a replacement for local component state or prop passing for data that is only relevant to a few components. For complex global state, consider dedicated state management libraries like Redux or Zustand.

**Practice Task**

Add a reset button in the `DetailsScreen` that sets the count back to 0.

1.  Add a `reset` function to the `value` prop of `CounterContext.Provider` in `CounterContext.js`.
2.  Implement the `reset` function in `CounterProvider` to set `count` back to `0`.
3.  In `DetailsScreen.js`, use the `reset` function from `useCounter` and add a new button that calls `reset`.