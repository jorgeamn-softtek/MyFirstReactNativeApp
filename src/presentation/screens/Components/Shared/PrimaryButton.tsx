import { Pressable, Text, StyleSheet } from 'react-native';

interface Props {
  title: string;
  onPress?: () => void;
  onLongPress?: () => void;
}

export const PrimaryButton = ({ title, onPress, onLongPress }: Props) => {
  return (
    <Pressable
      style={styles.pressable}
      onPress={onPress && onPress}
      onLongPress={onLongPress && onLongPress}
    >
      <Text style={styles.pressableTitle}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressableTitle: {
    color: 'white',
    fontSize: 16,
  },

  pressable: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'blue',
    color: 'white',
    fontSize: 20,
    borderRadius: 10,
  },
});
