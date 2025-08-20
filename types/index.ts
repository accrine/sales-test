export enum TaskStatus {
  Pending = "Pending",
  InProgress = "In Progress",
  Completed = "Completed",
  Cancelled = "Cancelled",
}
export type Task = {
  id: string;
  title: string;
  description: string;
  executionDateTime: Date;
  location: string;
  status: TaskStatus;
  dateAdded: Date;
};
