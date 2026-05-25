import { AuthProvider } from '@/contexts/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const queryClient = new QueryClient()

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    async function configurarNotificacoes() {
      await Notifications.requestPermissionsAsync();
    }

    configurarNotificacoes();
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
            <Slot />
            <StatusBar style="auto" />
        </AuthProvider>
      </QueryClientProvider>
  </ThemeProvider>
  );
}
