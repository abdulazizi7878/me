import pool from "../lib/db";

export async function getProfile() {
  const result = await pool.query(`
    SELECT
      id,
      name,
      bio,
      profile_image AS "profileImage",
      email,
      github_url AS "githubUrl",
      telegram_url AS "telegramUrl",
      website_url AS "websiteUrl",
      telegram_cta AS "telegramCta",
      created_at AS "createdAt",
      updated_at AS "updatedAt"
    FROM profile_settings
    ORDER BY id ASC
    LIMIT 1
  `);

  return result.rows[0] || null;
}

export async function updateProfile(profile) {
  const result = await pool.query(
    `
      UPDATE profile_settings
      SET
        name = $1,
        bio = $2,
        profile_image = $3,
        email = $4,
        github_url = $5,
        telegram_url = $6,
        website_url = $7,
        telegram_cta = $8,
        updated_at = NOW()
      WHERE id = (
        SELECT id
        FROM profile_settings
        ORDER BY id ASC
        LIMIT 1
      )
      RETURNING
        id,
        name,
        bio,
        profile_image AS "profileImage",
        email,
        github_url AS "githubUrl",
        telegram_url AS "telegramUrl",
        website_url AS "websiteUrl",
        telegram_cta AS "telegramCta",
        created_at AS "createdAt",
        updated_at AS "updatedAt"
    `,
    [
      profile.name,
      profile.bio || null,
      profile.profileImage || null,
      profile.email || null,
      profile.githubUrl || null,
      profile.telegramUrl || null,
      profile.websiteUrl || null,
      profile.telegramCta || "Contact me on Telegram",
    ]
  );

  return result.rows[0] || null;
}