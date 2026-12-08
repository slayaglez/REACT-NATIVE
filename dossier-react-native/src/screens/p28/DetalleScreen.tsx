import { obtenerPokemon, PokemonDetalle } from '@/api/pokemon';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, ActivityIndicator, StyleSheet, Text, View } from 'react-native';

// Práctica 28. Aplicación Pokémon: pantalla de detalle
export default function DetalleScreen() {

  const { nombre } = useLocalSearchParams<{ nombre: string }>();

  // lo de los estados
  const [pokemon, setPokemon] = useState<PokemonDetalle | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
  obtenerPokemon(nombre)
    .then(lista => setPokemon(lista))
    .catch(e => setError(String(e)))
    .finally(() => setCargando(false));
}, [nombre]);

  if (cargando) return <View style={styles.centro}><ActivityIndicator size="large" /></View>;
  if (error) return <View style={styles.centro}><Text>Error de conexión: {error}</Text></View>;
  if (pokemon === null) return <View style={styles.centro}><Text>No hay resultados</Text></View>;

  return (
    <View style={styles.contenedor}>
      <Text>Práctica 28: DetalleScreen</Text>
      {pokemon.sprites.front_default && <Image source={{ uri: pokemon.sprites.front_default }} style={styles.imagen} />}
      <Text>#{pokemon.id} {pokemon.name} </Text>
      <Text>Altura: {pokemon.height / 10} m</Text>
      <Text>Peso: {pokemon.weight / 10} kg</Text>
      <Text>{pokemon.types.map(t => t.type.name).join(', ')} </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  imagen: { width: 60, height: 60 },
  contenedor: {
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
    gap:10,
  },
});
