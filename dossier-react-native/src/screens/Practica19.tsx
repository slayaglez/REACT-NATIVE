import { StyleSheet, Text, View } from 'react-native';

// Práctica 19. Insertar emoticonos en el texto
export default function Practica19() {
  return (
    <View style={styles.contenedor}>
      <Text>Práctica 19: Insertar emoticonos en el texto</Text>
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
