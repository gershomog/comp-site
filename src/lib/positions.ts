import { getDb } from './db';
import type { JobType } from './form-options';

export type PositionInput = {
  title: string;
  department: string;
  location: string;
  jobType: JobType;
  description: string;
  requirements: string;
  isOpen: boolean;
};

export type Position = PositionInput & { id: number; slug: string; isSample: boolean; createdAt: string };

type Row = Omit<Position, 'isOpen' | 'isSample'> & { isOpen: number; isSample: number };

const select = `SELECT id, slug, title, department, location, job_type AS jobType, description, requirements,
  is_open AS isOpen, is_sample AS isSample, created_at AS createdAt FROM positions`;

const toPosition = (row: Row): Position => ({ ...row, isOpen: !!row.isOpen, isSample: !!row.isSample });

function freeSlug(title: string): string {
  const base =
    title
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'position';
  const taken = getDb().prepare('SELECT 1 FROM positions WHERE slug = ?');
  let slug = base;
  for (let n = 2; taken.get(slug); n++) slug = `${base}-${n}`;
  return slug;
}

export function listOpenPositions(): Position[] {
  return (getDb().prepare(`${select} WHERE is_open = 1 ORDER BY id DESC`).all() as Row[]).map(toPosition);
}

export function listPositions(): Position[] {
  return (getDb().prepare(`${select} ORDER BY id DESC`).all() as Row[]).map(toPosition);
}

export function getPosition(id: number): Position | null {
  const row = getDb().prepare(`${select} WHERE id = ?`).get(id) as Row | undefined;
  return row ? toPosition(row) : null;
}

export function createPosition(input: PositionInput, isSample = false): Position {
  const { lastInsertRowid } = getDb()
    .prepare(
      `INSERT INTO positions (slug, title, department, location, job_type, description, requirements, is_open, is_sample, created_at)
       VALUES (@slug, @title, @department, @location, @jobType, @description, @requirements, @isOpen, @isSample, @createdAt)`,
    )
    .run({
      ...input,
      slug: freeSlug(input.title),
      isOpen: Number(input.isOpen),
      isSample: Number(isSample),
      createdAt: new Date().toISOString(),
    });
  return getPosition(Number(lastInsertRowid))!;
}

/** The link (slug) stays the same so that shared addresses keep working. Saving a sample makes it a real position. Returns false if it no longer exists. */
export function updatePosition(id: number, input: PositionInput): boolean {
  const { changes } = getDb()
    .prepare(
      `UPDATE positions SET title = @title, department = @department, location = @location, job_type = @jobType,
       description = @description, requirements = @requirements, is_open = @isOpen, is_sample = 0 WHERE id = @id`,
    )
    .run({ ...input, isOpen: Number(input.isOpen), id });
  return changes > 0;
}

/** Applications for the position are kept, along with the title they were sent for. */
export function deletePosition(id: number): void {
  getDb().prepare('DELETE FROM positions WHERE id = ?').run(id);
}
