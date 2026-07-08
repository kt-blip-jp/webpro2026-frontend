import type { Task } from "../types/Task";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggleComplete: (task: Task) => void;
  onDetail: (task: Task) => void;
}

function TaskCard({ 
  task, 
  onEdit, 
  onDelete, 
  onToggleComplete, 
  onDetail 
  }: TaskCardProps) {
    
  const priorityText =
    task.priority === 3
      ? "高"
      : task.priority === 2
      ? "中"
      : "低";
         
  const priorityClass =
    task.priority === 3
      ? "priority priority-high"
      : task.priority === 2
      ? "priority priority-medium"
      : "priority priority-low";

  const today = new Date();
  const deadlineDate = new Date(task.deadline);

  const diffTime = deadlineDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const deadlineStatus =
    diffDays < 0
      ? "期限切れ"
      : diffDays <= 3
      ? "期限間近"
      : "";

  return (
    <div className="task-card">
      <h3 className={task.completed ? "completed" : ""}>
        {task.title}
      </h3>
      <p>
        期限：{task.deadline.split("T")[0]}
        {deadlineStatus && (
          <span className="deadline-warning">
            {deadlineStatus}
          </span>
        )}
      </p>
      <p>
        優先度：
        <span className={priorityClass}>
          {priorityText}
        </span>
      </p>

      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() =>
            onToggleComplete({
              ...task,
              completed: !task.completed,
            })
          }
        />
        完了
      </label>
      <button onClick={() => onDetail(task)}>
        詳細を見る
      </button>

      <button onClick={() => onEdit(task)}>
        編集
      </button>

      <button onClick={() => onDelete(task.id)}>
        削除
      </button>
    </div>
  );
}

export default TaskCard;