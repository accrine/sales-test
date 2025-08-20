import useTasks from "@/hooks/useTasks";
import { Task } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ReactNode, useEffect } from "react";

type AppLifecycleLayoutProps = {
  children: ReactNode;
};

const TASKS_STORAGE_KEY = "tasks";

export default function AppLifecycleLayout({
  children,
}: AppLifecycleLayoutProps) {
  const [tasks, setTasks] = useTasks();

  const saveCurrentTasks = async () => {
    try {
      await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
      console.log("Tasks saved successfully.");
    } catch (error) {
      console.error("Error saving tasks:", error);
    }
  };

  const loadCurrentTasks = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
      if (storedTasks) {
        const parsedTasks = JSON.parse(storedTasks);
        setTasks(
          parsedTasks.map((task: Task) => ({
            ...task,
            dateAdded: new Date(task.dateAdded),
            executionDateTime: new Date(task.executionDateTime),
          })),
        );
        console.log("Tasks loaded successfully.");
      }
    } catch (error) {
      console.error("Error loading tasks:", error);
    }
  };

  useEffect(() => {
    loadCurrentTasks();
  }, []);

  useEffect(() => {
    saveCurrentTasks();
  }, [tasks]);

  return <>{children}</>;
}
