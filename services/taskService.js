import { db } from "../database/db";

export async function getTasks() {
  return await db.getAllAsync("SELECT * FROM tasks ORDER BY created_at DESC");
}

export async function createTask(title, description, dueDate) {
  const result = await db.runAsync(
    `INSERT INTO tasks (title, description, due_date)
     VALUES (?, ?, ?)`,
    title,
    description,
    dueDate,
  );

  return result.lastInsertRowId;
}

export async function updateTask(id, isCompleted) {
  await db.runAsync(
    "UPDATE tasks SET is_completed = ? WHERE id = ?",
    isCompleted ? 1 : 0,
    id,
  );
}

export async function deleteTask(id) {
  await db.runAsync("DELETE FROM tasks WHERE id = ?", id);
}
