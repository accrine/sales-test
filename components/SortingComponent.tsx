import { SortOptions } from "@/app";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { tv } from "tailwind-variants";

interface SortingComponentProps {
  sortField: SortOptions;
  onSortChange: (field: SortOptions) => void;
}
const buttonStyles = tv({
  base: "rounded-lg px-4 py-2",
  variants: {
    status: {
      active: "bg-indigo-600",
      inactive: "bg-transparent",
    },
  },
});
const textStyles = tv({
  base: "text-sm font-medium",
  variants: {
    status: {
      active: "text-white",
      inactive: "text-gray-600",
    },
  },
});
export default function SortingComponent({
  sortField,
  onSortChange,
}: SortingComponentProps) {
  return (
    <View className="shadow-xs mb-5 flex-row rounded-xl border border-gray-100 bg-white p-1">
      <Pressable
        onPress={() => onSortChange("dateAdded")}
        className={buttonStyles({
          status: sortField === "dateAdded" ? "active" : "inactive",
        })}
      >
        <Text
          className={textStyles({
            status: sortField === "dateAdded" ? "active" : "inactive",
          })}
        >
          Newest
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onSortChange("status")}
        className={buttonStyles({
          status: sortField === "status" ? "active" : "inactive",
        })}
      >
        <Text
          className={textStyles({
            status: sortField === "status" ? "active" : "inactive",
          })}
        >
          By Status
        </Text>
      </Pressable>
    </View>
  );
}
