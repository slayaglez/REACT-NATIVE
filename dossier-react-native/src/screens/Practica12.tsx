import { StyleSheet, Text, View, Alert, Button, TouchableOpacity } from 'react-native';
import { useState } from 'react';

const colores = ['gold', 'tomato', 'skyblue', 'navy', 'green', 'white'];
const fondo = 'white';

// Práctica 12. Color aleatorio con confirmación
export default function Practica12() {
  const [fondo, setFondo] = useState('white');


  function randomColor(){
    return colores[Math.floor(Math.random()*colores.length)]
  }

  function cambiarFondo(){
    const propuesto = randomColor();

    Alert.alert(
      `Cambiar el fondo a ${propuesto}?`,
      'Si quieres solo',
      [
        {text: 'Cancelar', style: 'cancel'},
        {text: 'Aceptar', onPress: () => {setFondo(propuesto)}}
      ]
    );
  }

  return (
    <View style={[styles.contenedor, {backgroundColor: fondo }]}>
      <Text style={styles.texto}>Práctica 12: Color aleatorio con confirmación</Text>
      <TouchableOpacity><Button title="Cambiar" onPress={cambiarFondo}></Button></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  texto: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  contenedor: {
    flex: 1,
    padding: 20,
  },
});
