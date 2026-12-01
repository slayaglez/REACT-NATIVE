import { StyleSheet, Text, View } from 'react-native';

type Props = {
  id: number;
  onEliminar: (id: number) => void;
};

// Tarjeta de la práctica 17: nombre, altura, peso e IMC
export default function CardPersona({ id, onEliminar }: Props) {
  return (
    <View style={styles.tarjeta}>
      <Text>Persona {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {},
});
