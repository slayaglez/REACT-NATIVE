import { Stack } from 'expo-router';

// Stack propio de la práctica 21
export default function LayoutP21() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Primera' }} />
      <Stack.Screen name="segunda" options={{ title: 'Segunda' }} />
      <Stack.Screen name="tercera" options={{ title: 'Tercera' }} />
    </Stack>
  );
}
