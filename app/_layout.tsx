import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SeoHead } from '@/components/seo/SeoHead';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SeoHead />
      <Slot />
    </SafeAreaProvider>
  );
}
