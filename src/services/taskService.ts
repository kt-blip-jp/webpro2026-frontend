import type { Task } from "../types/Task";

// const API_URL = "http://localhost:3000/tasks";
const API_URL =
  import.meta.env.VITE_API_URL;

export async function getTasks(): Promise<Task[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("タスクの取得に失敗しました");
  }

  return response.json();
}

// ボタンを押したらPOST
export async function createTask(task: Omit<Task, "id">) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  if (!response.ok) {
    throw new Error("タスクの作成に失敗しました");
  }

  return response.json();
}

// PUT
export async function updateTask(task: Task) {
  const response = await fetch(`${API_URL}/${task.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  if (!response.ok) {
    throw new Error("タスクの更新に失敗しました");
  }

  return response.json();
}

// DELETE
export async function deleteTask(id: number) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("タスクの削除に失敗しました");
  }
}