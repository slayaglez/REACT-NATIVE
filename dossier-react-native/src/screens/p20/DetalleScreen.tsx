import { Button, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

// Práctica 20. Primer Stack: segunda pantalla
export default function DetalleScreen() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 20: DetalleScreen</Text>
      <Text style={styles.epico}>Texto super épico de detalle</Text>
      <Button title="Volver" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
  },
  // estilo cómicamente épico
  // sí usé la IA para esto
  // a la vida uno tiene que darle sazón
  epico: {
    marginVertical: 30,
    paddingVertical: 16,
    paddingHorizontal: 10,
    fontSize: 34,
    fontWeight: '900',
    fontStyle: 'italic',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 3,
    color: 'gold',
    backgroundColor: 'crimson',
    borderWidth: 5,
    borderColor: 'black',
    borderRadius: 4,
    textShadowColor: 'black',
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 1,
    transform: [{ rotate: '-6deg' }, { scale: 1.05 }],
  },
});
