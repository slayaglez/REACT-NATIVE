import { Href, Redirect } from 'expo-router';

// El índice enlaza a /practica21; el ejercicio está en /stack/p21
export default function Practica21() {
  return <Redirect href={'/stack/p21' as Href} />;
}
