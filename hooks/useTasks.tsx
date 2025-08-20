import { tasksAtom } from "@/atoms";
import { useAtom } from "jotai";

const useTasks = () => useAtom(tasksAtom);

export default useTasks;
