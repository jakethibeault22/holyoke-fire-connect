// Self-service account deletion (required by Apple App Review Guideline 5.1.1(v)).
//
// The account is ANONYMIZED rather than hard-deleted. Your schema cascades
// deletes from users to bulletins and messages, so a hard delete would erase
// every bulletin the person posted and every message they sent from other
// people's inboxes. Anonymizing removes the personal data (name, email,
// username, password, push tokens, roles) and keeps the department's records.

async function deleteOwnAccount(pool, user) {
  const roles = user.roles && user.roles.length ? user.roles : [user.role];

  // Matches the existing rule that Super User accounts can't be deleted
  if (roles.includes('super_user')) {
    return { status: 403, error: 'Super User accounts cannot be deleted from the app. Ask another Super User to change your role first.' };
  }

  // Never leave the system without an administrator
  if (roles.includes('admin')) {
    const others = await pool.query(
      `SELECT COUNT(DISTINCT u.id)::int AS n
         FROM users u
         JOIN user_roles ur ON ur.user_id = u.id
        WHERE ur.role IN ('admin', 'super_user')
          AND u.status = 'active'
          AND u.id <> $1`,
      [user.id]
    );
    if (others.rows[0].n === 0) {
      return { status: 409, error: 'You are the only administrator. Give another user the admin role before deleting your account.' };
    }
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(
      `UPDATE users
          SET name = 'Deleted user',
              email = 'deleted-' || id || '@deleted.invalid',
              username = 'deleted-' || id,
              password_hash = '!deleted',
              status = 'deleted',
              is_admin = 0,
              role = 'firefighter',
              must_change_password = FALSE,
              expo_push_token = NULL
        WHERE id = $1`,
      [user.id]
    );
    for (const table of ['user_roles', 'push_tokens', 'bulletin_reads', 'message_reads', 'password_reset_requests']) {
      await client.query(`DELETE FROM ${table} WHERE user_id = $1`, [user.id]);
    }
    await client.query('COMMIT');
    return { status: 200, success: true };
  } catch (err) {
    try { await client.query('ROLLBACK'); } catch (e) {}
    throw err;
  } finally {
    client.release();
  }
}

module.exports = { deleteOwnAccount };
