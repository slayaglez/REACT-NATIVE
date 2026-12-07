import { Button, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

// Práctica 21. Stack con tres pantallas: segunda pantalla
export default function SegundaScreen() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 21: SegundaScreen</Text>
      <Text style={styles.epico}>SEGUNDA PANTALLA</Text>
      <Button title="Ir a Tercera pantalla" onPress={() => router.push('/stack/p21/tercera')} />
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
