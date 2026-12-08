import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Práctica 28. Tarjeta reutilizable de un Pokémon en la lista
type Props = {
  nombre: string;
  imagen: string; // la url obvio
  onPress: () => void; // creo que debería decidir el padre (espero)
};

export default function PokemonCard({ nombre, imagen, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.tarjeta} onPress={onPress}>
      <Image source={{ uri: imagen }} style={styles.imagen} />
      <Text style={styles.nombre}>{nombre}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tarjeta: { flexDirection: 'row',
    alignItems: 'center',
    gap: 12, padding: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10
  },
  imagen: { width: 60, height: 60 },
  nombre: { 
    fontSize: 18,
    textTransform: 'capitalize' 
  },
});
