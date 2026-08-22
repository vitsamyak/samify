"use server"

import { revalidatePath } from "next/cache"
import { cookies } from "next/headers"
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
    const cookieStore = await cookies()
    const token = cookieStore.get("token")?.value

    if (!token) {
      return { userId: null, email: null, profile: null, error: "Not signed in" }
    }

    const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000/api"

    // Get auth status
    const meRes = await fetch(`${BACKEND_URL}/auth/me`, {
      headers: { Cookie: `token=${token}` }
    })
    if (!meRes.ok) {
      return { userId: null, email: null, profile: null, error: "Not signed in" }
    }
    const meData = await meRes.json()
    const user = meData.data

    // Get profile
    const profileRes = await fetch(`${BACKEND_URL}/profile`, {
      headers: { Cookie: `token=${token}` }
    })
    
    if (!profileRes.ok) {
      if (profileRes.status === 404) {
        // No profile exists yet
        return { userId: user.id, email: user.email ?? null, profile: null, error: null }
      }
      return { userId: user.id, email: user.email ?? null, profile: null, error: "Failed to load profile" }
    }
    
    const profileData = await profileRes.json()
    const mappedProfile: ProfileRow = {
      id: profileData.data.id,
      user_id: profileData.data.userId,
      full_name: profileData.data.fullName,
      phone: profileData.data.phone,
      email: user.email, // Use user email
      profession: profileData.data.profession,
      city: profileData.data.city,
      bio: profileData.data.bio,
      avatar_url: profileData.data.avatarUrl,
      created_at: profileData.data.createdAt,
      updated_at: profileData.data.updatedAt,
    }

    return { userId: user.id, email: user.email ?? null, profile: mappedProfile, error: null }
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
    const cookieStore = await cookies()
    const token = cookieStore.get("token")?.value

    if (!token) {
      return { ok: false, message: "You must be signed in to save your profile." }
    }

    const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000/api"

    // Determine mode (we can just call upsert via PUT)
    // The backend uses upsert so we don't strictly need to know if it's created or updated,
    // but we can assume "updated" or just check if it existed first if we wanted exact parity.
    // For simplicity, we just PUT and assume updated/created depending on response.

    const reqBody = {
      fullName: normalized.full_name,
      phone: normalized.phone,
      profession: normalized.profession,
      city: normalized.city,
      bio: normalized.bio,
      avatarUrl: normalized.avatar_url,
    }

    const putRes = await fetch(`${BACKEND_URL}/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Cookie: `token=${token}`
      },
      body: JSON.stringify(reqBody)
    })

    if (!putRes.ok) {
      const errData = await putRes.json().catch(() => ({}))
      return { ok: false, message: errData.error || errData.message || "Failed to save profile" }
    }

    revalidatePath("/profile")
    return { ok: true, message: "Your profile was saved successfully.", mode: "updated" }
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unexpected error while saving."
    return { ok: false, message: msg }
  }
}
