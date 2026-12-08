import { useState } from 'react';
import { Alert, Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { guardarProducto } from '@/db/tienda';

// Práctica 34. Tienda de productos: pestaña de alta
export default function AltaScreen() {
  // Los números se guardan como texto (TextInput siempre devuelve texto) y se convierten al guardar
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [descontinuado, setDescontinuado] = useState(false);
  const [mensaje, setMensaje] = useState('');

  async function guardar() {
    const p = Number(precio.replace(',', '.'));
    const s = Number(stock);

    // Validación con returns tempranos
    if (nombre.trim() === '') {
      Alert.alert('Error', 'El nombre no puede estar vacío');
      return;
    }
    if (precio.trim() === '' || isNaN(p) || p < 0) {
      Alert.alert('Error', 'El precio debe ser un número mayor o igual que 0');
      return;
    }
    if (stock.trim() === '' || !Number.isInteger(s) || s < 0) {
      Alert.alert('Error', 'El stock debe ser un número entero mayor o igual que 0');
      return;
    }

    try {
      const id = await guardarProducto(nombre.trim(), p, s, descontinuado);
      setMensaje(`Producto guardado con id ${id}`);
      setNombre('');
      setPrecio('');
      setStock('');
      setDescontinuado(false);
    } catch (e) {
      setMensaje('Error al guardar: ' + e);
    }
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Nuevo producto</Text>

      <TextInput value={nombre} onChangeText={setNombre} placeholder="Nombre" placeholderTextColor="#888" style={styles.input} />
      <TextInput value={precio} onChangeText={setPrecio} placeholder="Precio (€)" placeholderTextColor="#888" keyboardType="numeric" style={styles.input} />
      <TextInput value={stock} onChangeText={setStock} placeholder="Stock" placeholderTextColor="#888" keyboardType="numeric" style={styles.input} />

      <View style={styles.fila}>
        <Text>Descontinuado</Text>
        <Switch value={descontinuado} onValueChange={setDescontinuado} />
      </View>

      <Button title="Guardar" onPress={guardar} />
      <Text>{mensaje}</Text>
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
  titulo: { fontSize: 20, fontWeight: 'bold' },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    color: 'black',
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
