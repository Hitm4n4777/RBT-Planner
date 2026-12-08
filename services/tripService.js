import { db } from "../database/db";

export async function getTrips() {
  return await db.getAllAsync("SELECT * FROM trips ORDER BY created_at DESC");
}

export async function createTrip(
  title,
  destination,
  description,
  startDate,
  endDate,
) {
  const result = await db.runAsync(
    `INSERT INTO trips
      (title, destination, description, start_date, end_date)
     VALUES (?, ?, ?, ?, ?)`,
    title,
    destination,
    description,
    startDate,
    endDate,
  );

  return result.lastInsertRowId;
}

export async function deleteTrip(id) {
  await db.runAsync("DELETE FROM trips WHERE id = ?", id);
}
