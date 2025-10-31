import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function Layout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="splash" />
        <Stack.Screen name="index" />
        <Stack.Screen name="student" />
        <Stack.Screen name="volunteer" />
        <Stack.Screen name="programHead" />
        <Stack.Screen name="donor" />
      </Stack>

      <StatusBar style="auto" />
    </>
  );
}
