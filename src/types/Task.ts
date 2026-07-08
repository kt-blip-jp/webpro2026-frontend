export interface Task {
  id: number;
  title: string;
  description: string;
  deadline: string;
  estimatedHours: number;
  priority: number;
  completed: boolean;
}