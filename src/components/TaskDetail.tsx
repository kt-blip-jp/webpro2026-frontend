import type { Task } from "../types/Task";

interface TaskDetailProps {
  task: Task;
  onClose: () => void;
}

function TaskDetail({ task, onClose }: TaskDetailProps) {
  const priorityText =
    task.priority === 3
      ? "高"
      : task.priority === 2
      ? "中"
      : "低";

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>タスク詳細</h2>

        <p>
          <strong>タイトル：</strong>
          {task.title}
        </p>

        <p>
          <strong>説明：</strong>
          {task.description}
        </p>

        <p>
          <strong>期限：</strong>
          {task.deadline.split("T")[0]}
        </p>

        <p>
          <strong>見積時間：</strong>
          {task.estimatedHours}時間
        </p>

        <p>
          <strong>優先度：</strong>
          {priorityText}
        </p>

        <button onClick={onClose}>
          閉じる
        </button>
      </div>
    </div>
  );
}

export default TaskDetail;