import * as Haptics from 'expo-haptics';
import { Alert, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function DeleteButton() {
  const onDelete = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert('Delete', 'Are you sure?', [
      { text: 'Cancel' },
      { text: 'Delete', style: 'destructive' },
    ]);
  };

  return (
    <TouchableOpacity onPress={onDelete} style={styles.button}>
      <Text style={styles.text}>Delete</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: 10,
    padding: 14,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E8EB',
    borderRadius: 16
  },
  text: {
    color: '#FF3F3F',
    fontSize: 16,
    fontWeight: '500',
  },
});
