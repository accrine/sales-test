import React from "react";
import { Text, View } from "react-native";
import { tv } from "tailwind-variants";

export type NotificationType = "success" | "error" | "info";

export type NotificationProps = {
  message: string;
  type: NotificationType;
};

const viewStyle = tv({
  base: "rounded-lg p-4 opacity-95 shadow-lg",
  variants: {
    type: {
      success: "bg-green-500",
      error: "bg-red-500",
      info: "bg-blue-500",
    },
  },
});

export default function Notification({ message, type }: NotificationProps) {
  return (
    <View className="absolute bottom-8 left-4 right-4 z-50">
      <View
        className={viewStyle({
          type,
        })}
      >
        <Text className="text-center font-medium text-white">{message}</Text>
      </View>
    </View>
  );
}
