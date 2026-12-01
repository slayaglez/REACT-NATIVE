import { Stack } from 'expo-router';

// Stack propio de la práctica 20
export default function LayoutP20() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Inicio' }} />
      <Stack.Screen name="detalle" options={{ title: 'Detalle' }} />
    </Stack>
  );
}
