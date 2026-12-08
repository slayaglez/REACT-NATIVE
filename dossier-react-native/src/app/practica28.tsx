import { Href, Redirect } from 'expo-router';

// El índice enlaza a /practica28; el ejercicio está en /pokemon/p28
export default function Practica28() {
  return <Redirect href={'/pokemon/p28' as Href} />;
}
