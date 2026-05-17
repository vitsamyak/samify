import { redirect } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProfileFormSection } from "@/components/profile/profile-form-section"
import { getProfileForUser } from "./actions"

export default async function ProfilePage() {
  const { userId, email, profile, error } = await getProfileForUser()

  if (!userId) {
    redirect("/login?next=/profile")
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ProfileFormSection initialProfile={profile} authEmail={email ?? ""} loadError={error} />
      <Footer />
    </main>
  )
}
