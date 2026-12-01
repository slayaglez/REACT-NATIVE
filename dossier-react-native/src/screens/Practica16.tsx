import { StyleSheet, Text, View } from 'react-native';

// Práctica 16. Lista de productos
export default function Practica16() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 16: Lista de productos</Text>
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
