import { Stack } from 'expo-router';

// Stack propio de la práctica 22
// TODO: personalizar la cabecera (color de fondo, título blanco y centrado, tu nombre, sin botón de regreso)
export default function LayoutP22() {
  return (
    <Stack>
      <Stack.Screen name="index" />
      <Stack.Screen name="segunda" />
    </Stack>
  );
}
