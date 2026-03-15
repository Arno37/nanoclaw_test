import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const STORE_DIR = 'store';
const dbPath = path.join(STORE_DIR, 'messages.db');

if (!fs.existsSync(dbPath)) {
  console.error('Database not found at ' + dbPath);
  process.exit(1);
}

const db = new Database(dbPath);

const jid = '33699181511@s.whatsapp.net';
const name = 'Admin';
const folder = 'main';
const trigger = '@Andy';
const now = new Date().toISOString();

try {
  // Ensure the folder exists
  const groupFolder = path.join('groups', folder);
  if (!fs.existsSync(groupFolder)) {
    fs.mkdirSync(groupFolder, { recursive: true });
    fs.writeFileSync(path.join(groupFolder, 'CLAUDE.md'), '# Main Admin Group\n');
  }

  db.prepare(`
    INSERT OR REPLACE INTO registered_groups (jid, name, folder, trigger_pattern, added_at, is_main, requires_trigger)
    VALUES (?, ?, ?, ?, ?, 1, 0)
  `).run(jid, name, folder, trigger, now);

  console.log(`Successfully registered ${jid} as Main group in folder ${folder}`);
} catch (err) {
  console.error('Failed to register group:', err);
} finally {
  db.close();
}
