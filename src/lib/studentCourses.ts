import { supabase } from "@/integrations/supabase/client";

// RLS decides content access, even when a Master opens the student interface.
// Enrollment status must always belong to the signed-in person, not all rows
// that an administrator has permission to read.
export async function loadStudentCourses(userId: string) {
  const { data, error } = await supabase
    .from("tracks")
    .select("id, title, description, category, cover_image_url, estimated_hours, is_active, order_index, prerequisite_track_id, lessons(id, duration), enrollments(id, status)")
    .eq("is_active", true)
    .eq("enrollments.user_id", userId)
    .order("order_index");
  if (error) throw error;

  const { data: blocked, error: blockedError } = await supabase.rpc("my_blocked_track_ids");
  if (blockedError) throw blockedError;
  const hidden = new Set(blocked ?? []);
  return (data ?? []).filter((track) => !hidden.has(track.id));
}