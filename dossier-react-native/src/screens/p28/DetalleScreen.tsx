import { StyleSheet, Text, View } from 'react-native';

// Práctica 28. Aplicación Pokémon: pantalla de detalle
export default function DetalleScreen() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 28: DetalleScreen</Text>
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
