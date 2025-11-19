import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HelloWorldScreen } from './src/presentation/screens/HelloWorldScreen';
import { CounterScreen } from './src/presentation/screens/CounterScreen';

export const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <CounterScreen></CounterScreen>
    </SafeAreaView>
  );
};
