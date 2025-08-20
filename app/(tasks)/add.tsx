import { ControlledDateTimeInput } from "@/components/ControlledDateTimeInput";
import { ControlledTextInput } from "@/components/ControlledTextInput";
import useTasks from "@/hooks/useTasks";
import { Task, TaskStatus } from "@/types";
import { guidGenerator } from "@/utils/helper";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "expo-router";
import { useForm } from "react-hook-form";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as yup from "yup";

export type FormTask = Omit<Task, "id" | "dateAdded" | "status">;

export const addSchema = yup.object({
  title: yup
    .string()
    .required("Title is required")
    .min(3, "Title must be at least 3 characters"),
  description: yup
    .string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),
  location: yup
    .string()
    .required("Location is required")
    .min(5, "Enter a valid address"),
  executionDateTime: yup.date().required("Execution date is required"),
});
export default function AddTaskScreen() {
  const [_, setTasks] = useTasks();

  const { navigate } = useRouter();

  const { control, handleSubmit } = useForm<FormTask>({
    resolver: yupResolver(addSchema),
    defaultValues: {
      title: "",
      description: "",
      location: "",
      executionDateTime: undefined,
    },
  });

  const onSubmit = (data: FormTask) => {
    const newTask = {
      ...data,
      id: guidGenerator(),
      status: TaskStatus.Pending,
      dateAdded: new Date(),
    };

    setTasks((prev) => [...prev, newTask]);

    navigate({
      pathname: "/",
      params: {
        action: "add",
      },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="px-4 py-6" showsVerticalScrollIndicator={false}>
        <View className="mb-6 items-center">
          <Text className="text-2xl font-semibold text-gray-800">
            Add New Task{" "}
          </Text>
          <Text className="mt-1 text-sm text-gray-500">
            Fill in the details below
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
              Execution Date
            </Text>
            <ControlledDateTimeInput
              control={control}
              name="executionDateTime"
              placeholder="Date"
            />
          </View>
        </View>

        <View className="mt-6 flex-row gap-3">
          <Pressable
            onPress={() => navigate("/")}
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
            <Text className="text-center font-medium text-white">Add Task</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
