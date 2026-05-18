import { ThemeProvider } from '@/hooks/useThemeContext'
import { Stack } from 'expo-router'

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name='(tabs)' />
      </Stack>
    </ThemeProvider> 
  )
}
