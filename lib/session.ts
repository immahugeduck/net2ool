import { headers } from "next/headers"
import { auth } from "@/lib/auth"

export async function getSession() {
  return auth.api.getSession({ headers: await headers() })
}

/**
 * There is no Row Level Security on Neon, so every query that touches user
 * data must be scoped with the id returned here.
 */
export async function getUserId() {
  const session = await getSession()
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.id
}

/** For Route Handlers. Returns a 401 response when nobody is signed in. */
export async function unauthorizedIfSignedOut() {
  const session = await getSession()
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }
  return null
}
