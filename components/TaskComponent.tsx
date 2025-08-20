import { Task } from "@/types";
import { format } from "date-fns";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { tv } from "tailwind-variants";

const viewStyle = tv({
  base: "min-w-20 items-center rounded-full border px-2 py-1",
  variants: {
    status: {
      Pending: "border-yellow-200 bg-yellow-100",
      "In Progress": "border-blue-200 bg-blue-100",
      Completed: "border-green-200 bg-green-100",
      Cancelled: "border-red-200 bg-red-100",
    },
  },
});

const textStyle = tv({
  base: "text-xs font-medium",
  variants: {
    status: {
      Pending: "text-red-800",
      "In Progress": "text-blue-800",
      Completed: "text-green-800",
      Cancelled: "bg-red-100 text-red-800",
    },
  },
});

export default function TaskComponent({ task }: { task: Task }) {
  const { navigate } = useRouter();
  return (
    <Pressable
      className="mb-3 rounded-xl border border-gray-100 bg-white p-4 shadow-md"
      onPress={() =>
        navigate({
          pathname: "/(tasks)/[id]",
          params: { id: task.id },
        })
      }
    >
      <View className="flex-row justify-between">
        <Text
          className="flex-1 text-lg font-semibold text-gray-800"
          numberOfLines={1}
        >
          {task.title}
        </Text>
        <View
          className={viewStyle({
            status: task.status,
          })}
        >
          <Text
            className={textStyle({
              status: task.status,
            })}
          >
            {task.status}
          </Text>
        </View>
      </View>

      <Text className="mt-1 text-sm text-gray-500">
        {format(task.executionDateTime, "MMM dd, yyyy hh:mm a")}
      </Text>

      <Text className="mt-2 text-sm text-gray-600" numberOfLines={1}>
        📍 {task.location}
      </Text>
    </Pressable>
  );
}
