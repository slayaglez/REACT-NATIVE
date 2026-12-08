import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { buscarProductos, Producto } from '@/db/tienda';

// Práctica 34. Tienda de productos: pestaña de consulta con filtros
export default function ConsultaScreen() {
  const [texto, setTexto] = useState('');
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [ordenar, setOrdenar] = useState(false);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [error, setError] = useState<string | null>(null);

  // useCallback guarda la función y solo la vuelve a crear cuando cambia algún filtro
  const buscar = useCallback(async () => {
    try {
      setProductos(await buscarProductos({ texto, min, max, ordenarPorNombre: ordenar }));
      setError(null);
    } catch (e) {
      setError(String(e));
    }
  }, [texto, min, max, ordenar]);

  // useFocusEffect se ejecuta cada vez que la pestaña gana el foco
  // y tmb cuando cambia buscar, es decir, la lista se filtra mientras escribes
  useFocusEffect(
    useCallback(() => {
      buscar();
    }, [buscar]),
  );

  return (
    <View style={styles.contenedor}>
      <TextInput value={texto} onChangeText={setTexto} placeholder="Nombre contiene…" placeholderTextColor="#888" style={styles.input} />

      <View style={styles.fila}>
        <TextInput value={min} onChangeText={setMin} placeholder="Precio mín." placeholderTextColor="#888" keyboardType="numeric" style={[styles.input, styles.mitad]} />
        <TextInput value={max} onChangeText={setMax} placeholder="Precio máx." placeholderTextColor="#888" keyboardType="numeric" style={[styles.input, styles.mitad]} />
      </View>

      <View style={styles.fila}>
        <Text>Ordenar por nombre (A→Z)</Text>
        <Switch value={ordenar} onValueChange={setOrdenar} />
      </View>

      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={productos}
        keyExtractor={p => p.id.toString()}
        renderItem={({ item, index }) => (
          <View style={[styles.producto, { backgroundColor: index % 2 ? '#eee' : '#fff' }]}>
            <Text style={styles.nombre}>
              {item.nombre}
              {item.descontinuado === 1 ? ' (descontinuado)' : ''}
            </Text>
            <Text>{item.precio.toFixed(2)} €</Text>
            <Text>Stock: {item.stock}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No hay productos que cumplan los filtros</Text>}
      />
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
    borderColor: '#999',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    color: 'black',
  },
  mitad: { flex: 1 },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  producto: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    gap: 8,
  },
  nombre: { flex: 1 },
  error: { color: 'crimson' },
});
