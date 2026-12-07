import { Href, Redirect } from 'expo-router';

// El índice enlaza a /practica20, el ejercicio está en /stack/p20
export default function Practica20() {
  return <Redirect href={'/stack/p20' as Href} />;
}
