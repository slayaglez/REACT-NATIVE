import { StyleSheet, Text, View } from 'react-native';

// Práctica 20. Primer Stack: segunda pantalla
export default function DetalleScreen() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 20: DetalleScreen</Text>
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
