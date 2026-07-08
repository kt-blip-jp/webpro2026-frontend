import { createTask, getTasks, updateTask, deleteTask } from "../services/taskService";
import { useEffect, useState } from "react";
import type React from "react";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import TaskDetail from "../components/TaskDetail";
import type { Task } from "../types/Task";
import "./Home.css";

interface HomeProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

// task.mapを用いたことで、データの数だけ自動でカードを作れる
function Home({ tasks, setTasks }: HomeProps) {
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [detailTask, setDetailTask] = useState<Task | null>(null);
  const [showCompleted, setShowCompleted] = useState(false)
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
  async function fetchTasks() {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error(error);
    }
  }

  fetchTasks();
}, []);

  const handleCreateTask = async (task: Omit<Task, "id">) => {
    await createTask(task);

    const newTasks = await getTasks();
    setTasks(newTasks);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
  };

  const handleUpdateTask = async (task: Task) => {
    await updateTask(task);

    const newTasks = await getTasks();
    setTasks(newTasks);

    setEditingTask(null);
  };

  const handleDeleteTask = async (id: number) => {
    if (!window.confirm("このタスクを削除しますか？")) {
      return;
    }

    await deleteTask(id);

    const newTasks = await getTasks();
    setTasks(newTasks);

    if (editingTask?.id === id) {
      setEditingTask(null);
    }
  };

  const handleToggleComplete = async (task: Task) => {
    await updateTask(task);

    const newTasks = await getTasks();
    setTasks(newTasks);
  };


  return (
    <>
      {editingTask && (
        <p>編集中：{editingTask.title}</p>
      )}

      <h1>Task Manager</h1>
      <br/><br/>
      <TaskForm onSubmit={handleCreateTask} editingTask={editingTask} onUpdate={handleUpdateTask}/>

      <div className="toolbar">
        <button onClick={() => setEditingTask(null)}>
          ＋ 新しいタスク
        </button>
        <input 
          type="text" 
          placeholder="タスクを検索" 
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <label className="checkbox">
        <input 
          type="checkbox" 
          checked={showCompleted}
          onChange={(e) => setShowCompleted(e.target.checked)}
        />
        完了済みを表示
      </label>

      <div className="task-list">
        {tasks
          .filter((task) => 
            showCompleted
              ? task.completed
              : !task.completed
          )
          .filter((task) =>
            task.title.includes(searchText) ||
            task.description.includes(searchText)
          )
          .sort(
            (a, b) =>
              new Date(a.deadline).getTime() -
              new Date(b.deadline).getTime()
          )
          .map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onToggleComplete={handleToggleComplete}
            onDetail={setDetailTask}
          />
        ))}
      </div>
      {detailTask && (
        <TaskDetail
        task={detailTask}
        onClose={() => setDetailTask(null)}
        />
    )}
    </>
  );
}

export default Home;