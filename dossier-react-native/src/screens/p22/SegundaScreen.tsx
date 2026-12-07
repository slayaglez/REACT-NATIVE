import { Button, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

// Práctica 22. Personalizar la cabecera: segunda pantalla
export default function SegundaScreen() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 20: DetalleScreen</Text>
      <Text style={styles.epico}>La cabecera es el verdadero protagonista</Text>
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
    backgroundColor: 'navy',
    borderWidth: 5,
    borderColor: 'black',
    borderRadius: 4,
    textShadowColor: 'black',
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 1,
    transform: [{ rotate: '-6deg' }, { scale: 1.05 }],
  },
});
