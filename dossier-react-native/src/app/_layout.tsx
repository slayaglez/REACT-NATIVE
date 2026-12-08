import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack>
        <Stack.Screen name="stack/p20" options={{ headerShown: false }} />
        <Stack.Screen name="stack/p21" options={{ headerShown: false }} />
        <Stack.Screen name="stack/p22" options={{ headerShown: false }} />
        <Stack.Screen name="pokemon/p28" options={{ headerShown: false }} />
        <Stack.Screen name="tienda/p34" options={{ title: 'Tienda' }} />
      </Stack>
    </ThemeProvider>
  );
}
