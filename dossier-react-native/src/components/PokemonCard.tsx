import { StyleSheet, Text, View } from 'react-native';

// Práctica 28. Tarjeta reutilizable de un Pokémon en la lista
type Props = {
  nombre: string;
  // TODO: imagen y onPress
};

export default function PokemonCard({ nombre }: Props) {
  return (
    <View style={styles.tarjeta}>
      <Text>{nombre}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {},
});
