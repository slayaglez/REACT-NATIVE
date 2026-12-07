import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Práctica 19. Insertar emojis
export default function Practica19() {

  const [texto, setTexto] = useState('');

  function agregarHappy() {
    setTexto(actual => actual + ':-) ');
  }

  function agregarSad() {
    setTexto(actual => actual + ':-( ');
  }

  return (
    <View style={styles.contenedor}>
      <Text>Práctica 19: Insertar emojis</Text>
      <View style={styles.filaIconos}>
      <TouchableOpacity onPress={() => agregarHappy()}>
        <Ionicons name="happy-outline" size={40} color="green" />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => agregarSad()}>
        <Ionicons name="sad-outline" size={40} color="crimson" />
      </TouchableOpacity>
      </View>

      <TextInput value={texto} onChangeText={setTexto}></TextInput>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
  },
  filaIconos: {
    backgroundColor: 'white',
    gap: 10,
    flexDirection: 'row',
    padding: 20,
  }
});
