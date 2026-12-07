import { Button, StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';
import { useState } from 'react';

// Práctica 29. Localización del dispositivo
export default function Practica29() {

  const [mensaje, setMensaje] = useState('');

  async function preguntar(){
    // esto pide permiso y puede ser granted, denied o undetermined
      const permiso = await Location.requestForegroundPermissionsAsync();
      if(permiso.status == 'granted'){
        setMensaje('Permiso concedido');
        return true;
      }
      setMensaje('Error, no me diste permisos :(')
      return false;
      
  }

  async function doxear(){
    if(!(await preguntar())) return;

    try {
      const posicion = await Location.getCurrentPositionAsync({})
       setMensaje(`Latitud: ${posicion.coords.latitude}, Longitud: ${posicion.coords.longitude}`)
    }
    catch (e) {setMensaje('Error, no pude conseguir tu ubi | '+e)};
  }

  return (
    <View style={styles.contenedor}>
      <Text>Práctica 29: Localización del dispositivo</Text>
      <Button title='Podemos doxearte?' onPress={preguntar}></Button>
      <Button title='Auto-Doxear' onPress={doxear}></Button>
      <Text>{mensaje}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
  },
});
