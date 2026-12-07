import { Button, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';


// Práctica 21. Stack con tres pantallas: tercera pantalla
export default function TerceraScreen() {
  const { userName } = useLocalSearchParams<{ userName?: string }>();

  return (
    <View style={styles.contenedor}>
      <Text>Práctica 21: TerceraScreen</Text>
      <Text style={styles.epico}>Bienvenido, {userName ?? 'desconocido'} </Text>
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
    color: 'lime',
    backgroundColor: 'purple',
    borderWidth: 5,
    borderColor: 'black',
    borderRadius: 4,
    textShadowColor: 'black',
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 1,
    transform: [{ rotate: '-4deg' }, { scale: 1.05 }],
  },
});
