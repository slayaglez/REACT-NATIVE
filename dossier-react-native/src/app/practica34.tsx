import { Href, Redirect } from 'expo-router';

// El índice enlaza a /practica34; el ejercicio está en /tienda/p34
export default function Practica34() {
  return <Redirect href={'/tienda/p34' as Href} />;
}
