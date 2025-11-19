import { Text, View, StyleSheet } from 'react-native';

interface Props {
  name: string;
}

export const HelloWorldScreen = ({ name }: Props) => {
  return (
    <View style={styles.container}>
      <Text numberOfLines={2} style={styles.title}>
        Hello, {name}!
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },

  title: {
    fontSize: 40,
    textAlign: 'center',
    color: 'orange',
    padding: 20,
  },
});
