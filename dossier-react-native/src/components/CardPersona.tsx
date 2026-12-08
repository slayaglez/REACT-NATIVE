import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

type Props = {
  id: number;
  onEliminar: (id: number) => void;
};

// Tarjeta de la práctica 17: nombre, altura, peso e IMC

// El hijo no puede modificar el estado del padre directamente
//  el padre le pasa una función por props y el hijo la llama 
// los datos bajan por props y los eventos suben por funciones
export default function CardPersona({ id, onEliminar }: Props) {
  const [nombre, setNombre] = useState('');
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');

  const a = Number(altura.replace(',', '.'));
  const p = Number(peso);
  const valido = a > 0 && p > 0;
  const imc = valido ? p / (a * a) : null;

  return (
    <View style={styles.tarjeta}>
      <Text>Persona {id}</Text>
      <TextInput value={nombre} onChangeText={setNombre} placeholder="Nombre" style={styles.input} placeholderTextColor="#888"/>
      <TextInput value={altura} onChangeText={setAltura} placeholder="Altura (m), ej. 1.75" keyboardType="numeric" style={styles.input} placeholderTextColor="#888"/>
      <TextInput value={peso} onChangeText={setPeso} placeholder="Peso (kg)" keyboardType="numeric" style={styles.input} placeholderTextColor="#888"/>

      <Text>IMC: {imc?.toFixed(1) ?? '-'}</Text>

      <Button title="Eliminar" onPress={() => onEliminar(id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12, gap: 8 },
  input: { borderWidth: 1, borderColor: '#999', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 6, color: 'black' },
});
