import { Stack } from 'expo-router';

// Stack propio de la práctica 28: lista y detalle
export default function LayoutP28() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Pokédex' }} />
      <Stack.Screen name="[nombre]" options={{ title: 'Detalle' }} />
    </Stack>
  );
}
