"use client"

import { useEffect, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { format } from "date-fns"
import { User, Phone, Mail, Briefcase, MapPin, FileText, ImageIcon, Save, CheckCircle2, UploadCloud } from "lucide-react"
import { toast } from "sonner"
import { upsertProfile } from "@/app/profile/actions"
import { profileFormSchema, type ProfileFormValues } from "@/lib/validations/profile"
import type { ProfileRow } from "@/types/profile"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { Separator } from "@/components/ui/separator"

const fieldVariants = {
  hidden: { opacity: 0, y: 10 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.04 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

type ProfileFormSectionProps = {
  initialProfile: ProfileRow | null
  authEmail: string
  loadError: string | null
}

export function ProfileFormSection({ initialProfile, authEmail, loadError }: ProfileFormSectionProps) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [saveBanner, setSaveBanner] = useState<string | null>(null)

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      full_name: initialProfile?.full_name ?? "",
      phone: initialProfile?.phone ?? "",
      email: initialProfile?.email ?? authEmail ?? "",
      profession: initialProfile?.profession ?? "",
      city: initialProfile?.city ?? "",
      bio: initialProfile?.bio ?? "",
      avatar_url: initialProfile?.avatar_url ?? "",
    },
  })

  useEffect(() => {
    form.reset({
      full_name: initialProfile?.full_name ?? "",
      phone: initialProfile?.phone ?? "",
      email: initialProfile?.email ?? authEmail ?? "",
      profession: initialProfile?.profession ?? "",
      city: initialProfile?.city ?? "",
      bio: initialProfile?.bio ?? "",
      avatar_url: initialProfile?.avatar_url ?? "",
    })
  }, [initialProfile, authEmail, form])

  function onSubmit(values: ProfileFormValues) {
    startTransition(async () => {
      const result = await upsertProfile(values)
      if (result.ok) {
        toast.success(result.message)
        setSaveBanner(result.message)
        window.setTimeout(() => setSaveBanner(null), 5000)
        form.reset(values)
        router.refresh()
        return
      }
      setSaveBanner(null)
      toast.error(result.message)
      if (result.fieldErrors) {
        for (const [key, messages] of Object.entries(result.fieldErrors)) {
          const msg = messages?.[0]
          if (msg) {
            form.setError(key as keyof ProfileFormValues, { type: "server", message: msg })
          }
        }
      }
    })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB")
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      const base64String = reader.result as string
      form.setValue("avatar_url", base64String, { shouldDirty: true, shouldValidate: true })
    }
    reader.readAsDataURL(file)
  }

  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-20 md:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent)]" />
      <div className="pointer-events-none absolute inset-0 grid-background opacity-[0.12] dark:opacity-[0.08]" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center md:text-left"
        >
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Your{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              profile
            </span>
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Keep your details up to date. This information is stored securely and only visible to you.
          </p>
        </motion.div>

        {loadError ? (
          <Alert variant="destructive" className="mb-8">
            <AlertTitle>Could not load saved profile</AlertTitle>
            <AlertDescription>{loadError}</AlertDescription>
          </Alert>
        ) : null}

        <AnimatePresence mode="wait">
          {saveBanner ? (
            <motion.div
              key="save-ok"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="mb-8"
            >
              <Alert className="border-primary/30 bg-primary/5 text-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <AlertTitle>Saved</AlertTitle>
                <AlertDescription>{saveBanner}</AlertDescription>
              </Alert>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
          <motion.div
            layout
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <Card className="border-border/80 bg-card/80 shadow-lg backdrop-blur-md transition-shadow duration-300 hover:shadow-xl">
              <CardHeader>
                <CardTitle className="text-lg">Saved overview</CardTitle>
                <CardDescription>
                  {initialProfile
                    ? "This is what we have on file. Edit the form to update."
                    : "You have not saved a profile yet. Submit the form to create one."}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                {initialProfile ? (
                  <>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Name</p>
                      <p className="font-medium text-foreground">{initialProfile.full_name}</p>
                    </div>
                    <Separator />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Email</p>
                        <p className="text-foreground">{initialProfile.email}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Phone</p>
                        <p className="text-foreground">{initialProfile.phone}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Profession</p>
                        <p className="text-foreground">{initialProfile.profession}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">City</p>
                        <p className="text-foreground">{initialProfile.city}</p>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Bio</p>
                      <p className="whitespace-pre-wrap text-foreground">{initialProfile.bio}</p>
                    </div>
                    {initialProfile.avatar_url ? (
                      <>
                        <Separator />
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-2">Profile Image</p>
                          <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-primary/20">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={initialProfile.avatar_url}
                              alt="Profile Avatar"
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>
                      </>
                    ) : null}
                    <p className="pt-2 text-xs text-muted-foreground">
                      Profile created{" "}
                      {format(new Date(initialProfile.created_at), "MMM d, yyyy 'at' h:mm a")}
                      {" · "}
                      Last updated{" "}
                      {format(new Date(initialProfile.updated_at), "MMM d, yyyy 'at' h:mm a")}
                    </p>
                  </>
                ) : (
                  <p className="text-muted-foreground">
                    Complete the form to create your profile. Required fields are marked below.
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            layout
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            <Card className="border-border/80 bg-card/90 shadow-lg backdrop-blur-md transition-shadow duration-300 hover:shadow-xl">
              <CardHeader>
                <CardTitle className="text-lg">
                  {initialProfile ? "Edit your information" : "Create your profile"}
                </CardTitle>
                <CardDescription>Fields marked with * are required.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <motion.div custom={0} variants={fieldVariants} initial="hidden" animate="show">
                        <FormField
                          control={form.control}
                          name="full_name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full name *</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <User className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                  <Input
                                  className="pl-9 transition-[box-shadow,transform] duration-200 focus-visible:ring-primary/40"
                                  placeholder="Alex Morgan"
                                  {...field}
                                />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </motion.div>
                      <motion.div custom={1} variants={fieldVariants} initial="hidden" animate="show">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone number *</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Phone className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                  <Input className="pl-9" placeholder="+1 555 010 2030" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </motion.div>
                    </div>

                    <motion.div custom={2} variants={fieldVariants} initial="hidden" animate="show">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input className="pl-9" type="email" placeholder="you@company.com" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <motion.div custom={3} variants={fieldVariants} initial="hidden" animate="show">
                        <FormField
                          control={form.control}
                          name="profession"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Profession *</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Briefcase className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                  <Input className="pl-9" placeholder="Product designer" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </motion.div>
                      <motion.div custom={4} variants={fieldVariants} initial="hidden" animate="show">
                        <FormField
                          control={form.control}
                          name="city"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>City *</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <MapPin className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                  <Input className="pl-9" placeholder="San Francisco" {...field} />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </motion.div>
                    </div>

                    <motion.div custom={5} variants={fieldVariants} initial="hidden" animate="show">
                      <FormField
                        control={form.control}
                        name="bio"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Short bio / about *</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <FileText className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
                                <Textarea className="min-h-[120px] pl-9 pt-2.5" placeholder="Tell us about your work, interests, and goals…" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    <motion.div custom={6} variants={fieldVariants} initial="hidden" animate="show">
                      <FormField
                        control={form.control}
                        name="avatar_url"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Profile Image</FormLabel>
                            <FormControl>
                              <div className="flex items-center gap-4">
                                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-primary/40 bg-secondary/50">
                                  {field.value ? (
                                    /* eslint-disable-next-line @next/next/no-img-element */
                                    <img src={field.value} alt="Preview" className="h-full w-full object-cover" />
                                  ) : (
                                    <ImageIcon className="h-6 w-6 text-muted-foreground" />
                                  )}
                                </div>
                                <div className="relative flex-1">
                                  <label
                                    htmlFor="avatar-upload"
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                  >
                                    <UploadCloud className="h-4 w-4" />
                                    <span>Upload Image</span>
                                  </label>
                                  <input
                                    id="avatar-upload"
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageUpload}
                                  />
                                </div>
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    <motion.div
                      custom={7}
                      variants={fieldVariants}
                      initial="hidden"
                      animate="show"
                      className="flex flex-col gap-3 sm:flex-row sm:justify-end"
                    >
                      <Button
                        type="submit"
                        size="lg"
                        disabled={pending}
                        className="glow-primary bg-gradient-to-r from-primary to-accent text-primary-foreground transition-opacity hover:opacity-90"
                      >
                        {pending ? (
                          <>
                            <Spinner className="mr-2 h-4 w-4" />
                            Saving…
                          </>
                        ) : (
                          <>
                            <Save className="mr-2 h-4 w-4" />
                            {initialProfile ? "Save changes" : "Save profile"}
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
