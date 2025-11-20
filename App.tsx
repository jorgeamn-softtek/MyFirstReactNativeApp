import { SafeAreaView } from 'react-native-safe-area-context';
import { CounterM3Screen } from './src/presentation/screens/CounterM3Screen';
import { PaperProvider } from 'react-native-paper';
import { StyleSheet } from 'react-native';

import IonIcon from 'react-native-vector-icons/Ionicons';

export const App = () => {
  return (
    <PaperProvider
      settings={{
        icon: props => <IonIcon {...props} />,
      }}
    >
      <SafeAreaView style={styles.container}>
        <CounterM3Screen />
      </SafeAreaView>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
