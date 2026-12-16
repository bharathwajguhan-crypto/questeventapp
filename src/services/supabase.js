import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabaseConfigured = Boolean(url && publishableKey);
export const supabase = supabaseConfigured ? createClient(url, publishableKey) : null;
export const RESULTS_TABLE = "results";

export async function signInJudge(username, password) {
  const client = requireSupabase();
  if (username.trim().toLowerCase() !== "judge") {
    throw new Error("Invalid judge username or password.");
  }
  const { data, error } = await client.auth.signInWithPassword({
    email: "judge@quest2027.app",
    password
  });
  if (error) throw new Error("Invalid judge username or password.");
  return data;
}

export function requireSupabase() {
  if (!supabase) {
    throw new Error("Supabase is not configured. Add the project URL and publishable key to .env.local.");
  }
  return supabase;
}

export function getSubeventId(selected) {
  return `${selected.eventId}-${selected.level}-${selected.subEventIndex}`;
}

function fromDatabaseRow(row) {
  return {
    ...row,
    eventId: row.event_id,
    eventName: row.event_name,
    subEventId: row.subevent_id,
    subEventName: row.subevent_name,
    participantName: row.student_name,
    schoolName: row.school_name,
    finalScore: row.score,
    rank: row.position,
    submittedAt: row.submitted_at
  };
}

export async function fetchAllResults() {
  const client = requireSupabase();
  const { data, error } = await client
    .from(RESULTS_TABLE)
    .select("*")
    .order("submitted_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(fromDatabaseRow);
}

export async function fetchSubeventResults(selected) {
  const client = requireSupabase();
  const { data, error } = await client
    .from(RESULTS_TABLE)
    .select("*")
    .eq("event_id", String(selected.eventId))
    .eq("level", String(selected.level))
    .eq("subevent_id", getSubeventId(selected))
    .order("position", { ascending: true });
  if (error) throw error;
  return (data || []).map(fromDatabaseRow);
}

export async function upsertSubeventResults(selected, students) {
  const client = requireSupabase();
  const submittedAt = new Date().toISOString();
  const rows = students.map((student, index) => ({
    event_id: String(selected.eventId),
    event_name: selected.eventName || "Event",
    level: String(selected.level),
    subevent_id: getSubeventId(selected),
    subevent_name: selected.subEventName,
    position: index + 1,
    student_name: student.name.trim(),
    school_name: student.school,
    score: [30, 20, 10][index],
    submitted_at: submittedAt
  }));

  const { data, error } = await client
    .from(RESULTS_TABLE)
    .upsert(rows, { onConflict: "event_id,level,subevent_id,position" })
    .select("*");
  if (error) throw error;
  return (data || []).map(fromDatabaseRow);
}

export function subscribeToResults(onChange) {
  const client = requireSupabase();
  const channel = client
    .channel("quest-results-live")
    .on("postgres_changes", { event: "*", schema: "public", table: RESULTS_TABLE }, onChange)
    .subscribe();
  return () => { void client.removeChannel(channel); };
}
