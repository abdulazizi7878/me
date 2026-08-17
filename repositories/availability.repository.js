import pool from "../lib/db";

// Get the single availability settings record
export async function getAvailabilitySettings() {
  const result = await pool.query(`
    SELECT
      id,
      timezone,

      monday_enabled AS "mondayEnabled",
      monday_start AS "mondayStart",
      monday_end AS "mondayEnd",

      tuesday_enabled AS "tuesdayEnabled",
      tuesday_start AS "tuesdayStart",
      tuesday_end AS "tuesdayEnd",

      wednesday_enabled AS "wednesdayEnabled",
      wednesday_start AS "wednesdayStart",
      wednesday_end AS "wednesdayEnd",

      thursday_enabled AS "thursdayEnabled",
      thursday_start AS "thursdayStart",
      thursday_end AS "thursdayEnd",

      friday_enabled AS "fridayEnabled",
      friday_start AS "fridayStart",
      friday_end AS "fridayEnd",

      saturday_enabled AS "saturdayEnabled",
      saturday_start AS "saturdayStart",
      saturday_end AS "saturdayEnd",

      sunday_enabled AS "sundayEnabled",
      sunday_start AS "sundayStart",
      sunday_end AS "sundayEnd",

      created_at AS "createdAt",
      updated_at AS "updatedAt"

    FROM availability_settings
    ORDER BY id ASC
    LIMIT 1
  `);

  return result.rows[0] || null;
}

// Update the single availability settings record
export async function updateAvailabilitySettings(data) {
  const result = await pool.query(
    `
      UPDATE availability_settings
      SET
        timezone = $1,

        monday_enabled = $2,
        monday_start = $3,
        monday_end = $4,

        tuesday_enabled = $5,
        tuesday_start = $6,
        tuesday_end = $7,

        wednesday_enabled = $8,
        wednesday_start = $9,
        wednesday_end = $10,

        thursday_enabled = $11,
        thursday_start = $12,
        thursday_end = $13,

        friday_enabled = $14,
        friday_start = $15,
        friday_end = $16,

        saturday_enabled = $17,
        saturday_start = $18,
        saturday_end = $19,

        sunday_enabled = $20,
        sunday_start = $21,
        sunday_end = $22,

        updated_at = NOW()

      WHERE id = (
        SELECT id
        FROM availability_settings
        ORDER BY id ASC
        LIMIT 1
      )

      RETURNING
        id,
        timezone,

        monday_enabled AS "mondayEnabled",
        monday_start AS "mondayStart",
        monday_end AS "mondayEnd",

        tuesday_enabled AS "tuesdayEnabled",
        tuesday_start AS "tuesdayStart",
        tuesday_end AS "tuesdayEnd",

        wednesday_enabled AS "wednesdayEnabled",
        wednesday_start AS "wednesdayStart",
        wednesday_end AS "wednesdayEnd",

        thursday_enabled AS "thursdayEnabled",
        thursday_start AS "thursdayStart",
        thursday_end AS "thursdayEnd",

        friday_enabled AS "fridayEnabled",
        friday_start AS "fridayStart",
        friday_end AS "fridayEnd",

        saturday_enabled AS "saturdayEnabled",
        saturday_start AS "saturdayStart",
        saturday_end AS "saturdayEnd",

        sunday_enabled AS "sundayEnabled",
        sunday_start AS "sundayStart",
        sunday_end AS "sundayEnd",

        created_at AS "createdAt",
        updated_at AS "updatedAt"
    `,
    [
      data.timezone,

      data.mondayEnabled,
      data.mondayStart || null,
      data.mondayEnd || null,

      data.tuesdayEnabled,
      data.tuesdayStart || null,
      data.tuesdayEnd || null,

      data.wednesdayEnabled,
      data.wednesdayStart || null,
      data.wednesdayEnd || null,

      data.thursdayEnabled,
      data.thursdayStart || null,
      data.thursdayEnd || null,

      data.fridayEnabled,
      data.fridayStart || null,
      data.fridayEnd || null,

      data.saturdayEnabled,
      data.saturdayStart || null,
      data.saturdayEnd || null,

      data.sundayEnabled,
      data.sundayStart || null,
      data.sundayEnd || null,
    ]
  );

  return result.rows[0] || null;
}