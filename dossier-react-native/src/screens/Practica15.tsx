import { Alert, Button, Switch, TextInput, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

type FichaPersona = {
  nombre: string;
  // por el text input
  edad: string;
  casado: boolean;
  jubilado: boolean;
};

// Práctica 15. Completar el formulario
export default function Practica15() {

  // propiedad de la clase
  const [datos, setDatos] = useState<FichaPersona>({
    nombre: '', edad: '', casado: false, jubilado: false,
  });

  // lo que seria un setter omnipotente
  function cambiarCampo<arg extends keyof FichaPersona>(campo: arg, valor: FichaPersona[arg]) {
    setDatos(actual => ({ ...actual, [campo]: valor }));
  }

  function enviar() {
    if (datos.nombre.trim() === '') {
      Alert.alert('Error', 'El nombre no puede estar vacío');
      return;

    }
    const edad = Number(datos.edad);
    if (datos.edad.trim() === '' || isNaN(edad) || edad < 0) {
      Alert.alert('Error', 'La edad debe ser un número válido');
      return;
    }
    Alert.alert(`Gracias por contarme tu vida ${datos.nombre}`, `Ahora sé que tienes ${edad} años, estás ${datos.casado ? "casado" : "solo"} y ${datos.jubilado ? "jubilado" : "sigues cotizando como un tigre"}`);
  }

  return (
    <View style={styles.contenedor}>
      <Text>Práctica 15: Completar el formulario</Text>

      <View style={styles.fila}>
        <Text>Nombre</Text>
        <TextInput value={datos.nombre} onChangeText={v => cambiarCampo('nombre', v)} style={styles.input} />
      </View>

      <View style={styles.fila}>
        <Text>Edad</Text>
        <TextInput value={datos.edad} onChangeText={v => cambiarCampo('edad', v)} keyboardType="numeric" style={styles.input} />
      </View>

      <View style={styles.fila}>
        <Text>Casado</Text>
        <Switch value={datos.casado} onValueChange={v => cambiarCampo('casado', v)} />
      </View>


      <View style={styles.fila}>
        <Text>Jubilado</Text>
        <Switch value={datos.jubilado} onValueChange={v => cambiarCampo('jubilado', v)} />
      </View>

      <Button title='Enviar' onPress={enviar}></Button>

    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
  },

  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginVertical: 8,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
});
