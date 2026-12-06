import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>Hanad Hassan</Text>
      <Text>Student ID: 101337849</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
