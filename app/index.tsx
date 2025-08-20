import Notification, { NotificationProps } from "@/components/Notification";
import SortingComponent from "@/components/SortingComponent";
import TasksList from "@/components/TasksList";
import useTasks from "@/hooks/useTasks";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export type SortOptions = "dateAdded" | "status";

export default function TaskScreen() {
  const [tasks] = useTasks();

  const { navigate } = useRouter();
  const params = useLocalSearchParams();

  const [notification, setNotification] = useState<NotificationProps | null>(
    null,
  );

  useEffect(() => {
    const action = params.action as string;
    switch (action) {
      case "add":
        setNotification({
          message: "Task added successfully",
          type: "success",
        });
        break;
      case "edit":
        setNotification({
          message: "Task edited successfully",
          type: "success",
        });
        break;
      case "delete":
        setNotification({
          message: "Task deleted successfully",
          type: "success",
        });
        break;
      default:
        break;
    }

    const timer = setTimeout(() => {
      setNotification(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [params.action]);

  const [sortField, setSortField] = useState<SortOptions>("dateAdded");

  return (
    <SafeAreaView className="flex-1 bg-gray-50 px-4 py-6">
      <View className="mb-6 flex-row items-center justify-between">
        <Text className="text-2xl font-bold text-gray-800">Tasks</Text>
        <Pressable
          onPress={() => {
            navigate("/(tasks)/add");
          }}
          className="h-12 w-12 items-center justify-center rounded-full bg-indigo-600 active:bg-indigo-700"
        >
          <Text className="text-xl text-white">+</Text>
        </Pressable>
      </View>

      <SortingComponent sortField={sortField} onSortChange={setSortField} />
      <TasksList tasks={tasks} sortField={sortField} />
      {notification && <Notification {...notification} />}
    </SafeAreaView>
  );
}
