// Add an already-posted bulletin to the firehouse displays, change how long it
// stays up, or take it off (minutes = 0). The time counts from NOW, not from
// when the bulletin was posted.
//
// Allowed: admins, the person who posted it, or anyone who can post in that
// category. The rules (durations, blocked categories, canPost) are passed in
// from routes/api.js so there is only one copy of them.

async function setBulletinDisplay({ pool, user, bulletinId, minutes, critical, durations, blockedCategories, canPost }) {
  if (!Number.isInteger(bulletinId)) {
    return { status: 400, error: 'Invalid bulletin' };
  }
  if (minutes !== 0 && !durations.includes(minutes)) {
    return { status: 400, error: 'Invalid display duration' };
  }

  const found = await pool.query('SELECT category, user_id FROM bulletins WHERE id = $1', [bulletinId]);
  if (found.rows.length === 0) {
    return { status: 404, error: 'Bulletin not found' };
  }
  const { category, user_id: authorId } = found.rows[0];

  const allowed = authorId === user.id || (await canPost(user.id, category));
  if (!allowed) {
    return { status: 403, error: 'Not authorized to change this bulletin' };
  }
  if (minutes > 0 && blockedCategories.includes(category)) {
    return { status: 400, error: 'Bulletins in this category cannot be shown on the displays' };
  }

  const result = minutes > 0
    ? await pool.query(
        `UPDATE bulletins
            SET display_until = CURRENT_TIMESTAMP + ($2 * INTERVAL '1 minute'),
                display_critical = $3
          WHERE id = $1
      RETURNING display_until, display_critical`,
        [bulletinId, minutes, !!critical]
      )
    : await pool.query(
        `UPDATE bulletins
            SET display_until = NULL, display_critical = FALSE
          WHERE id = $1
      RETURNING display_until, display_critical`,
        [bulletinId]
      );

  return { status: 200, success: true, ...result.rows[0] };
}

module.exports = { setBulletinDisplay };
