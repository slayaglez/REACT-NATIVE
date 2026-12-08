// Práctica 28. Funciones HTTP de PokeAPI (https://pokeapi.co/api/v2/)

const BASE = 'https://pokeapi.co/api/v2';

// Un elemento de la lista: /pokemon?limit=N devuelve { results: [{ name, url }, ...] }
export type PokemonResumen = { name: string; url: string };


export type PokemonDetalle = {
  id: number;
  name: string;
  height: number; // decímetros
  weight: number; // hectogramos
  types: { type: { name: string } }[];
  sprites: { front_default: string | null };
};


export async function listarPokemon(limite = 50): Promise<PokemonResumen[]> {
  const respuesta = await fetch(`${BASE}/pokemon?limit=${limite}`);
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status} al cargar la lista`);
  const datos = await respuesta.json();
  return datos.results;
}


export async function obtenerPokemon(nombre: string): Promise<PokemonDetalle> {
  const respuesta = await fetch(BASE+"/pokemon/"+nombre.toLocaleLowerCase());
  if (!respuesta.ok) throw new Error(`No se encontró "${nombre}"`);
  const datos = await respuesta.json();
  return datos;
}

export function imagenDe(url: string) {
  const id = url.split('/').filter(Boolean).pop();
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}
