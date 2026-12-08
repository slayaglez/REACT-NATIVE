import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { imagenDe, listarPokemon, PokemonResumen } from '@/api/pokemon';
import PokemonCard from '@/components/PokemonCard';
import { Href, router } from 'expo-router';

// Práctica 28. Aplicación Pokémon: pantalla de lista
export default function ListaScreen() {
  // en esencia representa los 3 estados de la peticion
  const [pokemons, setPokemons] = useState<PokemonResumen[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect ejecuta algo solo la primera vez que se carga el componente
  useEffect(() => {
    listarPokemon()
      .then(lista => setPokemons(lista)) // si va bien guarda la lista
      .catch(e => setError(String(e)))   // si no guardo el mensaje
      .finally(() => setCargando(false));  // sea cokmo sea dejo de cargar
  }, []);

  if (cargando) return <View style={styles.centro}><ActivityIndicator size="large" /></View>;
  if (error) return <View style={styles.centro}><Text>Error de conexión: {error}</Text></View>;
  if (pokemons.length === 0) return <View style={styles.centro}><Text>No hay resultados</Text></View>;

  return (
    <View style={styles.contenedor}>
      <Text>Práctica 28: ListaScreen</Text>
      <FlatList
        data={pokemons}
        keyExtractor={p => p.name}
        renderItem={({ item }) => (
          <PokemonCard
            nombre={item.name}
            imagen={imagenDe(item.url)}
            onPress={() => router.push(`/pokemon/p28/${item.name}` as Href)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  contenedor: {
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
    gap:10,
  },
});
