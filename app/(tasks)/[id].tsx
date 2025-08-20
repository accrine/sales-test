import { ControlledDateTimeInput } from "@/components/ControlledDateTimeInput";
import { ControlledPickerInput } from "@/components/ControlledPickerInput";
import { ControlledTextInput } from "@/components/ControlledTextInput";
import useTasks from "@/hooks/useTasks";
import { Task, TaskStatus } from "@/types";
import { yupResolver } from "@hookform/resolvers/yup";
import { format } from "date-fns";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useForm } from "react-hook-form";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as yup from "yup";
import { addSchema } from "./add";

type FormTask = Omit<Task, "id" | "dateAdded">;

const editSchema = addSchema.shape({
  status: yup
    .mixed<TaskStatus>()
    .oneOf(Object.values(TaskStatus))
    .required("Status is required"),
});

export default function TasksScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [tasks, setTasks] = useTasks();
  const router = useRouter();

  const taskToEdit = tasks.find((task) => task.id === id);

  const { control, handleSubmit, reset } = useForm<FormTask>({
    resolver: yupResolver(editSchema),
    defaultValues: {
      title: taskToEdit?.title,
      description: taskToEdit?.description,
      location: taskToEdit?.location,
      executionDateTime: taskToEdit?.executionDateTime,
      status: taskToEdit?.status,
    },
  });

  const onSubmit = (data: FormTask) => {
    if (!taskToEdit) return;
    const updatedTask = {
      ...taskToEdit,
      ...data,
    };

    setTasks((prev) =>
      prev.map((task) => (task.id === id ? updatedTask : task)),
    );

    router.navigate({
      pathname: "/",
      params: {
        action: "edit",
      },
    });
  };

  const handleDelete = () => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: removeTask,
      },
    ]);
  };

  const removeTask = () => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    router.navigate({
      pathname: "/",
      params: {
        action: "delete",
      },
    });
  };

  if (!taskToEdit) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-gray-50">
        <Text className="text-gray-500">Task not found</Text>
        <Pressable
          onPress={() => router.back()}
          className="mt-4 rounded-lg bg-gray-200 px-4 py-2"
        >
          <Text className="text-gray-700">Go Back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="px-4 py-6" showsVerticalScrollIndicator={false}>
        <View className="mb-6 items-center">
          <Text className="text-2xl font-semibold text-gray-800">
            Edit Task
          </Text>
          <Text className="mt-1 text-sm text-gray-500">
            Update your task details
          </Text>
        </View>

        <View className="mx-1 rounded-2xl border border-gray-100 bg-white px-5 py-6 shadow-sm">
          <View className="mb-5">
            <Text className="mb-2 text-sm font-medium text-gray-700">
              Title
            </Text>
            <ControlledTextInput
              control={control}
              name="title"
              placeholder="e.g. Team Meeting"
            />
          </View>

          <View className="mb-5">
            <Text className="mb-2 text-sm font-medium text-gray-700">
              Description
            </Text>
            <ControlledTextInput
              control={control}
              name="description"
              placeholder="e.g. This task is for..."
            />
          </View>

          <View className="mb-5">
            <Text className="mb-2 text-sm font-medium text-gray-700">
              Location
            </Text>
            <ControlledTextInput
              control={control}
              name="location"
              placeholder="e.g. Office, 123 Main St"
            />
          </View>

          <View className="mb-5">
            <Text className="mb-2 text-sm font-medium text-gray-700">
              Status
            </Text>
            <ControlledPickerInput
              values={Object.values(TaskStatus).map((status) => ({
                label: status,
                value: status,
              }))}
              control={control}
              name="status"
              placeholder="e.g. Pending"
            />
          </View>

          <View className="mb-5">
            <Text className="mb-2 text-sm font-medium text-gray-700">
              Execution Date
            </Text>
            <ControlledDateTimeInput
              control={control}
              name="executionDateTime"
              placeholder="Select date & time"
            />
          </View>

          <View className="mt-8 border-t border-gray-200 pt-4">
            <View className="flex-row justify-between">
              <Text className="text-sm text-gray-500">Created</Text>
              <Text className="text-sm font-medium text-gray-800">
                {format(taskToEdit.dateAdded, "MMM dd, yyyy hh:mm a")}
              </Text>
            </View>
          </View>
        </View>

        <View className="mt-6 flex-row gap-3">
          <Pressable
            onPress={() =>
              router.navigate({
                pathname: "/",
              })
            }
            className="flex-1 rounded-xl border border-gray-300 bg-gray-50 py-3 active:bg-gray-100"
          >
            <Text className="text-center font-medium text-gray-700">
              Cancel
            </Text>
          </Pressable>
          <Pressable
            onPress={handleSubmit(onSubmit)}
            className="flex-1 rounded-xl bg-indigo-600 py-3 active:bg-indigo-700"
          >
            <Text className="text-center font-medium text-white">
              Save Changes
            </Text>
          </Pressable>
        </View>

        <Pressable
          onPress={handleDelete}
          className="mt-4 rounded-xl border border-red-200 bg-red-50 py-3 active:bg-red-100"
        >
          <Text className="text-center font-medium text-red-600">
            Delete Task
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
