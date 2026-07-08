import { useEffect, useState } from "react";
import type { Task } from "../types/Task";

// Propsを定義
interface TaskFormProps {
  onSubmit: (task: Omit<Task, "id">) => void;
  editingTask: Task | null;
  onUpdate: (task: Task) => void;
}

// フォームの値を保存するコンポーネント
function TaskForm({ onSubmit, editingTask, onUpdate }: TaskFormProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [deadline, setDeadline] = useState("");
    const [estimatedHours, setEstimatedHours] = useState(0);
    const [priority, setPriority] = useState(1);

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
            setDeadline(editingTask.deadline.split("T")[0]);
            setEstimatedHours(editingTask.estimatedHours);
            setPriority(editingTask.priority);
        } 
    }, [editingTask]);

    return (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (editingTask) {
                onUpdate({
                    id: editingTask.id,
                    title,
                    description,
                    deadline,
                    estimatedHours,
                    priority,
                    completed: editingTask.completed,
                });
            } else {
                onSubmit({
                    title,
                    description,
                    deadline,
                    estimatedHours,
                    priority,
                    completed: false,
                });
            }

            setTitle("");
            setDescription("");
            setDeadline("");
            setEstimatedHours(0);
            setPriority(1);
          }}
        >
          <h2>NEW TASK</h2>
        
        <br /><br />

        <input
            type="text"
            placeholder="タイトル"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        />

        <br /><br />

        <textarea
            placeholder="説明"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
        />

        <br /><br />
        <label>
            期限（YYYY-MM-DD）
        </label>
        <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        />

        <br /><br />
        <label>
            見積時間（作業予定時間：時間）
        </label>
        <input
            type="number"
            placeholder="例：2"
            value={estimatedHours}
            onChange={(e) => setEstimatedHours(Number(e.target.value))}
        />

        <br /><br />
        <label>
            優先度（1:低  2:中  3:高）
        </label>
        <input
            type="number"
            min="1"
            max="3"
            value={priority}
            onChange={(e) => setPriority(Number(e.target.value))}
        />

        <br /><br />

        <button type="submit">
            {editingTask ? "更新" : "追加"}
        </button>
    </form>
);
}

export default TaskForm;