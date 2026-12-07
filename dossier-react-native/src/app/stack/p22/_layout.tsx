import { Stack } from 'expo-router';

// Stack propio de la práctica 22
// TODO: personalizar la cabecera (color de fondo, título blanco y centrado, tu nombre, sin botón de regreso)
export default function LayoutP22() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{
        title: 'CBAS',
        headerTitleAlign: 'center',
        headerStyle: { backgroundColor: 'crimson' },
        headerTintColor: '#fff',
        headerBackVisible: false,
      }} />
      <Stack.Screen name="segunda" options={{
        title: 'Protagonista',
        headerTitleAlign: 'center',
        headerStyle: { backgroundColor: 'purple' },
        headerTintColor: '#fff',
        headerBackVisible: false,
      }} />
    </Stack>
  );
}
