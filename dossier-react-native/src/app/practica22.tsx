import { Href, Redirect } from 'expo-router';

// El índice enlaza a /practica22; el ejercicio está en /stack/p22
export default function Practica22() {
  return <Redirect href={'/stack/p22' as Href} />;
}
