import { SESSION_COOKIE } from "@/server/auth/session-shared";

/*
 * The landing page (specs/003-landing-page) is for browsers that haven't
 * started using Tare. The session cookie lasts 14 days, so it can't tell a new
 * visitor from someone who has been away; a second, long-lived cookie says only
 * that this browser has started. It holds no ID.
 */

export const STARTED_COOKIE = "tare_started";

export const LANDING_PATH = "/welcome";

/** Remembers that this browser has started, then opens the app. */
export const START_PATH = "/start";

/** Browsers cap cookies at 400 days; each new session renews it. */
const STARTED_MAX_AGE_S = 400 * 24 * 60 * 60;

/** Set by the server only: Safari drops cookies set by scripts after a week. */
export const startedCookie = () => ({
  name: STARTED_COOKIE,
  value: "1",
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: STARTED_MAX_AGE_S,
});

/**
 * What "/" shows: the landing page to a new visitor, otherwise Brew.
 * "remember" is Brew for someone with a session from before the marker, which
 * is then set.
 */
export function firstVisit(hasCookie: (name: string) => boolean): "landing" | "remember" | "app" {
  if (hasCookie(STARTED_COOKIE)) return "app";
  return hasCookie(SESSION_COOKIE) ? "remember" : "landing";
}
