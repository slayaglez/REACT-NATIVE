import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';
import { guardarPersona } from '@/db/personas';

// Práctica 32. Guardar personas
export default function Practica32() {

  const [mensaje, setMensaje] = useState('');
  const [nombre, setNombre] = useState('');


  async function guardar() {
    if (nombre.trim() == '') return;
    try {
      const id = await guardarPersona(nombre.trim());
      setMensaje(`La persona se ha guardado con el id ${id}`);
      setNombre('');
    } catch (e) {
      setMensaje('Error al guardar: ' + e);
    }
  }

  return (
    <View style={styles.contenedor}>
      <Text>Práctica 32: Guardar personas</Text>
      <Text>{mensaje}</Text>
      <TextInput style={styles.input} value={nombre} onChangeText={setNombre}/>
      <Button title={'Guardar'} onPress={guardar}></Button>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
});
