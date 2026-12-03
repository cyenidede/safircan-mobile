import { supabase } from '@/lib/supabase';

export type FutureSelfNote = {
  noteId: string;
  deliverAt: string;
  createdAt: string;
  openedAt: string | null;
  isUnlocked: boolean;
  body: string | null;
};

type FutureSelfNoteRow = {
  note_id: string;
  deliver_at: string;
  created_at: string;
  opened_at: string | null;
  is_unlocked: boolean;
  body: string | null;
};

function requireSupabase() {
  if (!supabase) {
    throw new Error('supabase_not_configured');
  }

  return supabase;
}

function mapNote(row: FutureSelfNoteRow): FutureSelfNote {
  return {
    noteId: row.note_id,
    deliverAt: row.deliver_at,
    createdAt: row.created_at,
    openedAt: row.opened_at,
    isUnlocked: row.is_unlocked,
    body: row.body,
  };
}

export async function createFutureSelfNote(
  body: string,
  deliverAt: Date,
) {
  const client = requireSupabase();

  const { data, error } = await client.rpc(
    'create_future_self_note',
    {
      p_body: body.trim(),
      p_deliver_at: deliverAt.toISOString(),
    },
  );

  if (error) throw error;

  const row = Array.isArray(data)
    ? data[0]
    : data;

  if (
    !row
    || typeof row.note_id !== 'string'
  ) {
    throw new Error('future_note_create_failed');
  }

  return {
    noteId: row.note_id as string,
    deliverAt: row.deliver_at as string,
  };
}

export async function listFutureSelfNotes() {
  const client = requireSupabase();

  const { data, error } = await client.rpc(
    'list_future_self_notes',
  );

  if (error) throw error;

  return (
    Array.isArray(data)
      ? data
      : []
  ).map((row) =>
    mapNote(row as FutureSelfNoteRow),
  );
}

export async function openFutureSelfNote(
  noteId: string,
) {
  const client = requireSupabase();

  const { data, error } = await client.rpc(
    'open_future_self_note',
    {
      p_note_id: noteId,
    },
  );

  if (error) throw error;

  const row = Array.isArray(data)
    ? data[0]
    : data;

  if (!row) {
    throw new Error('future_note_open_failed');
  }

  return {
    noteId: row.note_id as string,
    deliverAt: row.deliver_at as string,
    createdAt: row.created_at as string,
    openedAt: row.opened_at as string | null,
    body: row.body as string,
  };
}

export async function deleteFutureSelfNote(
  noteId: string,
) {
  const client = requireSupabase();

  const { data, error } = await client.rpc(
    'delete_future_self_note',
    {
      p_note_id: noteId,
    },
  );

  if (error) throw error;

  return data === true;
}