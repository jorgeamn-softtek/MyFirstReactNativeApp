import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

export const CounterScreen = () => {
  const [count, setCount] = useState(1);

  return (
    <View style={styles.container}>
      <Text style={styles.counter}>{count}</Text>
      <View>
        <Button
          onPress={() => setCount(count + 1)}
          onLongPress={() => setCount(0)}
          mode="contained"
        >
          <Text>Incrementar</Text>
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'blue',
    color: 'white',
    fontSize: 20,
    borderRadius: 10,
  },

  counter: {
    fontSize: 45,
    fontWeight: '300',
    fontFamily: 'Helvetica Neue',
    color: 'black',
  },
});
