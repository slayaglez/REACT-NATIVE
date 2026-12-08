import { Alert, Modal, TextInput, Button, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

const colores = ['red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink', 'black', 'white', 'gray', 'gold', 'tomato', 'skyblue', 'navy', 'lightblue', 'crimson'];
const fondo = 'white';

// Práctica 13. Introducir el color
export default function Practica13() {
  const [visible, setVisible] = useState(false);
  const [colorEscrito, setColorEscrito] = useState('lightblue');
  const [fondo, setFondo] = useState('white');


  function cambiarFondo(){
    const color = colorEscrito.trim().toLowerCase();
    if (!colores.includes(color)){
      Alert.alert(
      `${color} no es un color válido`,
      'bobo',
      [
        {text: 'Ostia es verdad', style: 'cancel'},
      ]
    );
    } else {
      setFondo(color);
    }

    
  }

  return (
    <View style={[styles.contenedor, {backgroundColor: fondo }]}>
      <Text>Práctica 13: Introducir el color</Text>
      <Modal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
        <View style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#0008' }}>
          <View style={{ padding: 20, backgroundColor: 'white', borderRadius: 12, gap:10 }}>
            <TextInput value={colorEscrito} onChangeText={setColorEscrito} placeholder="Color CSS" />
            <Button title="Cancelar" onPress={() => setVisible(false)} />
            <Button title="Aceptar" onPress={() => { cambiarFondo(); setVisible(false); }} />
          </View>
        </View>
      </Modal>
      <Button title="Cambiar color" onPress={() => setVisible(true)} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    gap: 10,
    flex: 1,
    padding: 20,
  },
});
