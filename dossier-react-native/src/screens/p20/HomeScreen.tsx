import { StyleSheet, Text, View } from 'react-native';

// Práctica 20. Primer Stack: pantalla inicial
export default function HomeScreen() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 20: HomeScreen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
  },
});
