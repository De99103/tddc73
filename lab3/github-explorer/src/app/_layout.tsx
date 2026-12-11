import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#0D1117",
        },
        headerTintColor: "#FFFFFF",
      }}
    >
      <Stack.Screen
        name="index"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="details"
        options={{ title: "Repository Details" }}
      />
    </Stack>
  );
}