import type { PostgrestError } from "@supabase/supabase-js"

function isMissingProfilesTable(message: string, code?: string): boolean {
  if (code === "42P01" || code === "PGRST205") return true
  const m = message.toLowerCase()
  return m.includes("could not find the table") && m.includes("profiles")
}

export function mapProfileLoadError(error: PostgrestError): string {
  const { message, code } = error
  if (isMissingProfilesTable(message, code)) {
    return "The profiles table was not found. Apply the SQL migration in supabase/migrations/ to your Supabase project."
  }
  if (code === "42501" || message.toLowerCase().includes("permission denied")) {
    return "You do not have permission to read this profile. Check Row Level Security policies in Supabase."
  }
  return message || "Could not load profile."
}

export function mapProfileSaveError(error: PostgrestError): string {
  const { message, code, details } = error
  if (code === "23505" || details?.includes("already exists")) {
    return "A profile for this account already exists. Your save was merged as an update."
  }
  if (isMissingProfilesTable(message, code)) {
    return "The profiles table was not found. Apply the SQL migration in supabase/migrations/ to your Supabase project."
  }
  if (code === "42501" || message.toLowerCase().includes("permission denied")) {
    return "Saving was blocked by database permissions. Check Row Level Security policies for profiles."
  }
  if (code === "23503") {
    return "Your session is invalid. Please sign in again and retry."
  }
  return message || "Could not save profile."
}
