import { Button, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

// Práctica 20. Primer Stack: pantalla inicial
// esto es flutter en esencia, pantallas, pila, platos blablabla
export default function HomeScreen() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 20: HomeScreen</Text>
      <Button title="Ir a detalle" onPress={() => router.push('/stack/p20/detalle')} />
      <Button title="Volver" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    gap: 10,
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
  },
});
