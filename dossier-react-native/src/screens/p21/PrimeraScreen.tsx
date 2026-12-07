import { Button, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

// Práctica 21. Stack con tres pantallas: primera pantalla
export default function PrimeraScreen() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 21: PrimeraScreen</Text>
      <Text>Si vas a la tercera desde aquí entras como Cbas, si vas a la segunda y luego a la tercera, entras como desconocido</Text>
      <Button title="Ir a Segunda pantalla" onPress={() => router.push('/stack/p21/segunda')} />
      <Button title="Ir a Tercera pantalla" onPress={() => router.push({ pathname: '/stack/p21/tercera', params: {userName: 'Cbas'}})} />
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
