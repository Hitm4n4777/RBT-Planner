import { db } from "../database/db";

export async function getPlans() {
  return await db.getAllAsync(
    "SELECT * FROM plans ORDER BY created_at DESC"
  );
}

export async function getPlanById(id) {
  return await db.getFirstAsync(
    "SELECT * FROM plans WHERE id = ?",
    [id]
  );
}

export async function createPlan(title, description, startDate, endDate) {
  const result = await db.runAsync(
    `INSERT INTO plans (title, description, start_date, end_date)
     VALUES (?, ?, ?, ?)`,
    [title, description, startDate, endDate]
  );

  return result.lastInsertRowId;
}

export async function updatePlan(id, title, description, startDate, endDate) {
  await db.runAsync(
    `UPDATE plans
     SET title = ?, description = ?, start_date = ?, end_date = ?
     WHERE id = ?`,
    [title, description, startDate, endDate, id]
  );
}

export async function deletePlan(id) {
  await db.runAsync(
    "DELETE FROM plans WHERE id = ?",
    [id]
  );
}