import { StyleSheet, Text, View } from 'react-native';

// Práctica 17. Tarjetas para calcular el IMC
export default function Practica17() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 17: Tarjetas para calcular el IMC</Text>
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
