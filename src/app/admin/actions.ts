"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, checkAdminPassword, computeAdminSessionToken, isValidAdminSession } from "@/lib/adminAuth";
import { getClientIp, isRateLimited } from "@/lib/requestGuards";
import { setConnectPaused } from "@/lib/sitePause";

const LOGIN_LIMIT = 8;
const LOGIN_WINDOW_MS = 15 * 60_000;

export async function loginAction(formData: FormData) {
  const hdrs = await headers();
  if (await isRateLimited(`admin-login:${getClientIp(hdrs)}`, LOGIN_LIMIT, LOGIN_WINDOW_MS)) {
    redirect("/admin?error=1");
  }

  const password = String(formData.get("password") ?? "");
  if (!checkAdminPassword(password)) {
    redirect("/admin?error=1");
  }

  const store = await cookies();
  store.set(ADMIN_SESSION_COOKIE, computeAdminSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/admin");
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(ADMIN_SESSION_COOKIE);
  redirect("/admin");
}

// Every server action is a callable endpoint on its own, not just a button
// handler — re-checking the session here (rather than trusting that only
// an authed page renders the button) is what actually protects it.
export async function setPausedAction(formData: FormData) {
  const store = await cookies();
  if (!isValidAdminSession(store.get(ADMIN_SESSION_COOKIE)?.value)) {
    redirect("/admin");
  }
  const paused = formData.get("paused") === "1";
  await setConnectPaused(paused);
  redirect("/admin");
}
