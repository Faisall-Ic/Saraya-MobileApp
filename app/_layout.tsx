import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="started" options={{ headerShown: false }} />
        <Stack.Screen name="sigin" options={{ headerShown: false }} />
        <Stack.Screen name="sigup" options={{ headerShown: false }} />
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        <Stack.Screen name="survey1" options={{ headerShown: false }} />
        <Stack.Screen name="survey2" options={{ headerShown: false }} />
        <Stack.Screen name="survey3" options={{ headerShown: false }} />
        <Stack.Screen name="survey4" options={{ headerShown: false }} />
        <Stack.Screen name="survey5" options={{ headerShown: false }} />
        <Stack.Screen name="congrats" options={{ headerShown: false }} />
        <Stack.Screen name="notifikasi" options={{ headerShown: false }} />
        <Stack.Screen name="level" options={{ headerShown: false }} />
        <Stack.Screen name="roadmap" options={{ headerShown: false }} />
        <Stack.Screen name="lesson3" options={{ headerShown: false }} />
        <Stack.Screen name="quiz" options={{ headerShown: false }} />
        <Stack.Screen name="congratss" options={{ headerShown: false }} />
        <Stack.Screen name="chatelve" options={{ headerShown: false }} />
        <Stack.Screen name="trackkeuangan" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
