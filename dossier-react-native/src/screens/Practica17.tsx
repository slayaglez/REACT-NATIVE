import { Button, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import CardPersona from '@/components/CardPersona';

// Práctica 17. Tarjetas para calcular el IMC
export default function Practica17() {
  const [ids, setIds] = useState<number[]>([]);
  const [siguiente, setSiguiente] = useState(1);

  function anadir() {
    setIds(actuales => [...actuales, siguiente]);
    setSiguiente(n => n + 1);
  }

  function eliminar(id: number) {
    // me quedo con todos menos ese
    setIds(actuales => actuales.filter(x => x !== id));
  }

  return (
    <View style={styles.contenedor}>
      <Text>Práctica 17: Tarjetas para calcular el IMC</Text>
      {ids.map(id => (
        <CardPersona key={id} id={id} onEliminar={eliminar} />
      ))}
      <Button title="+" onPress={anadir} />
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
