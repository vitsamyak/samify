"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import { mapProfileLoadError, mapProfileSaveError } from "@/lib/profile-errors"
import { profileFormSchema, type ProfileFormValues } from "@/lib/validations/profile"
import type { ProfileRow } from "@/types/profile"

export type UpsertProfileResult =
  | { ok: true; message: string; mode: "created" | "updated" }
  | { ok: false; message: string; fieldErrors?: Record<string, string[] | undefined> }

function normalizeProfileInput(values: ProfileFormValues) {
  return {
    full_name: values.full_name.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    profession: values.profession.trim(),
    city: values.city.trim(),
    bio: values.bio.trim(),
    avatar_url: values.avatar_url?.trim() ? values.avatar_url.trim() : null,
  }
}

export async function getProfileForUser(): Promise<{
  userId: string | null
  email: string | null
  profile: ProfileRow | null
  error: string | null
}> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()
    if (userError || !user) {
      return { userId: null, email: null, profile: null, error: "Not signed in" }
    }
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle()
    if (error) {
      return { userId: user.id, email: user.email ?? null, profile: null, error: mapProfileLoadError(error) }
    }
    return { userId: user.id, email: user.email ?? null, profile: data as ProfileRow | null, error: null }
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Failed to load profile"
    return { userId: null, email: null, profile: null, error: msg }
  }
}

export async function upsertProfile(input: ProfileFormValues): Promise<UpsertProfileResult> {
  const parsed = profileFormSchema.safeParse(input)
  if (!parsed.success) {
    const flat = parsed.error.flatten().fieldErrors
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: flat }
  }

  const normalized = normalizeProfileInput(parsed.data)

  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()
    if (userError || !user) {
      return { ok: false, message: "You must be signed in to save your profile." }
    }

    const { data: existing } = await supabase
      .from("profiles")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle()

    const mode: "created" | "updated" = existing ? "updated" : "created"

    const row = {
      user_id: user.id,
      full_name: normalized.full_name,
      phone: normalized.phone,
      email: normalized.email,
      profession: normalized.profession,
      city: normalized.city,
      bio: normalized.bio,
      avatar_url: normalized.avatar_url,
    }

    const { error } = await supabase.from("profiles").upsert(row, {
      onConflict: "user_id",
    })

    if (error) {
      return { ok: false, message: mapProfileSaveError(error) }
    }

    revalidatePath("/profile")
    const message =
      mode === "created"
        ? "Your profile was created successfully."
        : "Your profile was updated successfully."
    return { ok: true, message, mode }
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unexpected error while saving."
    return { ok: false, message: msg }
  }
}
