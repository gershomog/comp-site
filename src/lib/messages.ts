import { getDb } from './db';

export type MessageInput = { name: string; email: string; company: string | null; subject: string; message: string };
export type Message = MessageInput & { id: number; handled: boolean; createdAt: string };
type Row = Omit<Message, 'handled'> & { handled: number };

const select =
  'SELECT id, name, email, company, subject, body AS message, handled, created_at AS createdAt FROM messages';
const toMessage = (row: Row): Message => ({ ...row, handled: !!row.handled });

export function createMessage(input: MessageInput): number {
  const { lastInsertRowid } = getDb()
    .prepare(
      `INSERT INTO messages (name, email, company, subject, body, created_at)
       VALUES (@name, @email, @company, @subject, @message, @createdAt)`,
    )
    .run({ ...input, createdAt: new Date().toISOString() });
  return Number(lastInsertRowid);
}

export function listMessages(): Message[] {
  return (getDb().prepare(`${select} ORDER BY id DESC`).all() as Row[]).map(toMessage);
}

export function getMessage(id: number): Message | null {
  const row = getDb().prepare(`${select} WHERE id = ?`).get(id) as Row | undefined;
  return row ? toMessage(row) : null;
}

export function setMessageHandled(id: number, handled: boolean): void {
  getDb().prepare('UPDATE messages SET handled = ? WHERE id = ?').run(Number(handled), id);
}

export function deleteMessage(id: number): void {
  getDb().prepare('DELETE FROM messages WHERE id = ?').run(id);
}
