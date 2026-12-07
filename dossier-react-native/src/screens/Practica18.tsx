import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Entrada = { id: string; texto: string; fecha: string };

// Práctica 18. Diario de emociones
export default function Practica18() {

  const [texto, setTexto] = useState('');
  const [entradas, setEntradas] = useState<Entrada[]>([]);

  function agregar() {
    if (texto.trim() == '') return;

    const ahora = new Date();
    const nueva: Entrada = {
      id: Date.now().toString(),
      texto: texto,
      fecha: ahora.toLocaleDateString() + ' ' + ahora.toLocaleTimeString()
    };
    
    // recuerda que el spread es pa meter algo que ya tienes
    // en un array nuevo, en este caso es el .add() de listas de java,
    // sin esto el estado es inmutable y no vuelve a cargar la referencia
    setEntradas(actuales =>  [nueva, ...actuales]);
    setTexto('');
  }

  function asignaIcono(texto: string){
    if(texto.includes(':-)')) return 'happy-outline';
    if(texto.includes(':-(')) return 'sad-outline';
    return 'help-circle-outline' // por los dias que no sepas como te sientes
  }

  function asignaColor(texto: string){
    if(texto.includes(':-)')) return 'green';
    if(texto.includes(':-(')) return 'crimson';
    return 'grey' // por los dias que no sepas como te sientes
  }

  return (
    // recuerda repasar el FlatList para la defensa
    // FlatList recorre data y llama a renderItem cada vez
    // por elemento
      <View style={styles.contenedor}>
        <Text>Práctica 18: Diario de emociones</Text>
      <TextInput value={texto} onChangeText={setTexto} placeholder="¿Cómo te sientes?" />
      <Button title="Añadir" onPress={agregar} />

      <FlatList
        data={entradas}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Ionicons name={asignaIcono(item.texto)} size={32} color={asignaColor(item.texto)}/>
            <View>
              <Text>{item.texto}</Text>
              <Text>{item.fecha}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

//<Ionicons name="happy-outline" size={32} color="green" />
//<Ionicons name="sad-outline" size={32} color="crimson" />

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
  },
});
