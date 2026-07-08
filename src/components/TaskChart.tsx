import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie } from "react-chartjs-2";
import type { Task } from "../types/Task";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

interface TaskChartProps {
  tasks: Task[];
}

function TaskChart({ tasks }: TaskChartProps) {

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const incomplete = tasks.length - completed;

  const data = {
    labels: ["完了", "未完了"],
    datasets: [
      {
        data: [completed, incomplete],
        backgroundColor: [
            "#4caf50",
            "#e74c3c",
        ],
      },
    ],
  };

  return (
    <div>
      <h3>タスク状態</h3>
      <br/><br/>
      <Pie data={data} />
    </div>
  );
}

export default TaskChart;