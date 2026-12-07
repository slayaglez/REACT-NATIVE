import { Button, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

// Práctica 22. Personalizar la cabecera: primera pantalla
export default function PrimeraScreen() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 22: PrimeraScreen</Text>
      <Button title="Ir a segunda" onPress={() => router.push('/stack/p22/segunda')} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    gap:10,
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
  },
});
