import { Stack } from "expo-router";
import "../global.css";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#78a5d3" },
        headerTintColor: "#0351b7",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: "Home" }}
      />
      <Stack.Screen
        name="project"
        options={{ title: "Projects" }}
      />
      <Stack.Screen
        name="about"
        options={{ title: "About" }}
      />
    </Stack>
  );
}