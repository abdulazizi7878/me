import pool from "../lib/db";

export async function createVisitorMessage({ name, message }) {
  const result = await pool.query(
    `
      INSERT INTO visitor_messages (
        name,
        message
      )
      VALUES ($1, $2)
      RETURNING
        id,
        name,
        message,
        created_at AS "createdAt"
    `,
    [name, message]
  );

  return result.rows[0];
}

export async function getVisitorMessages() {
  const result = await pool.query(
    `
      SELECT
        id,
        name,
        message,
        created_at AS "createdAt"
      FROM visitor_messages
      ORDER BY created_at DESC
    `
  );

  return result.rows;
}

export async function getAvailabilitySchedule() {
  const result = await pool.query(
    `
      SELECT
        id,
        day_of_week AS "dayOfWeek",
        start_time AS "startTime",
        end_time AS "endTime",
        is_active AS "isActive"
      FROM availability_schedule
      WHERE is_active = TRUE
      ORDER BY day_of_week, start_time
    `
  );

  return result.rows;
}

export async function createAvailabilitySlot({
  dayOfWeek,
  startTime,
  endTime,
}) {
  const result = await pool.query(
    `
      INSERT INTO availability_schedule (
        day_of_week,
        start_time,
        end_time
      )
      VALUES ($1, $2, $3)
      RETURNING
        id,
        day_of_week AS "dayOfWeek",
        start_time AS "startTime",
        end_time AS "endTime",
        is_active AS "isActive"
    `,
    [dayOfWeek, startTime, endTime]
  );

  return result.rows[0];
}

export async function deleteAvailabilitySlot(id) {
  const result = await pool.query(
    `
      DELETE FROM availability_schedule
      WHERE id = $1
    `,
    [id]
  );

  return result.rowCount > 0;
}