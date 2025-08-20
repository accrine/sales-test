import AppLifecycleLayout from "@/components/AppLifecycleLayout";
import { Stack } from "expo-router";
import { Provider } from "jotai";
import { defaultConfig } from "tailwind-variants";
import "../styles/global.css";

defaultConfig.twMerge = false;

export default function RootLayout() {
  return (
    <Provider>
      <AppLifecycleLayout>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              animation: "fade",
            }}
          />
          <Stack.Screen
            name="(tasks)"
            options={{
              animation: "fade_from_bottom",
            }}
          />
        </Stack>
      </AppLifecycleLayout>
    </Provider>
  );
}
