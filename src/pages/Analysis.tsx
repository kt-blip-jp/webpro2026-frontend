import type { Task } from "../types/Task";
import TaskChart from "../components/TaskChart";

interface AnalysisProps {
  tasks: Task[];
}

function Analysis({ tasks }: AnalysisProps) {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const incomplete = total - completed;

  const completionRate =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  const averageHours =
    total === 0
      ? 0
      : (
          tasks.reduce(
            (sum, task) => sum + Number(task.estimatedHours || 0),
            0
          ) / total
        ).toFixed(1);

  return (
    <div>
      <h3>タスク分析結果</h3>

      <p>総タスク数：{total}</p>
      <p>完了：{completed}</p>
      <p>未完了：{incomplete}</p>
      <p>完了率：{completionRate}%</p>
      <p>平均見積時間：{averageHours}時間</p>
        <br/><br/>
      <TaskChart tasks={tasks} />
    </div>
  );
}

export default Analysis;