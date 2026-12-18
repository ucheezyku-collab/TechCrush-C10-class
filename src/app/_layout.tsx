import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
      <Stack>
        <Stack.Screen name="(tab)" options={{ title: 'Home', headerShown:false }} /> 
        <Stack.Screen  name="login" options={{ title: 'Login', headerShown:false }} /> 
      </Stack> 
      ); 
}