import { StyleSheet, Switch, Text, View } from 'react-native';
import { useState } from 'react';

// Práctica 14. Borde activado por Switch
export default function Practica14() {

  const [activo, setActivo] = useState(false);


  return (
    <View style={[styles.contenedor, activo && styles.contenedorRojo]}>
      <Text>Práctica 14: Borde activado por Switch</Text>
      <Switch value={activo} onValueChange={setActivo} thumbColor={activo ? 'orange' : 'brown'} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: 'whitesmoke',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    padding: 20,
  },
  contenedorRojo: {
    borderColor: 'red',
    borderWidth: 8,
  },
});
