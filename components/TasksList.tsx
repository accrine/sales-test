import { Task } from "@/types";
import { ScrollView } from "react-native";
import TaskComponent from "./TaskComponent";

interface TasksListProps {
  tasks: Array<Task>;
  sortField: "dateAdded" | "status";
}

export default function TasksList({ tasks, sortField }: TasksListProps) {
  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortField === "dateAdded") {
      return b.dateAdded.getTime() - a.dateAdded.getTime();
    }
    return a.status.localeCompare(b.status);
  });

  return (
    <ScrollView className="flex-1">
      {sortedTasks.map((task) => (
        <TaskComponent key={task.id} task={task} />
      ))}
    </ScrollView>
  );
}
