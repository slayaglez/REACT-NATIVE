import { FlatList, StyleSheet, Text, View } from 'react-native';

type Producto = { id: string; nombre: string; precio: number; stock: number };

const productos: Producto[] = [
  { id: '1', nombre: 'Leche', precio: 1.2, stock: 30 },
  { id: '2', nombre: 'Pan', precio: 0.5, stock: 39 },
  { id: '3', nombre: 'Hielo', precio: 1.25, stock: 56 },
  { id: '4', nombre: 'Agua', precio: 1.5, stock: 12 },
  { id: '5', nombre: 'Jamón', precio: 2.2, stock: 21 },
  { id: '6', nombre: 'Queso', precio: 2.5, stock: 12 },
];

// Práctica 16. Lista de productos
export default function Practica16() {

  return (
    <View style={styles.contenedor}>
      <Text>Práctica 16: Lista de productos</Text>
      <FlatList
        data={productos}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <View style={{ padding: 12, backgroundColor: index % 2 ? '#eee' : '#fff' , flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text>{item.nombre}</Text>
            <Text>{item.precio.toFixed(2)} €</Text>
            <Text>{item.stock}</Text>
          </View>
        )}
        ListHeaderComponent={<Text style={styles.cabecera}>Lista de productos</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  cabecera: { 
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12
  },
  contenedor: {
    gap:30,
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
  },
});
