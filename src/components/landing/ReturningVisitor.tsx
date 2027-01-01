"use client";

import { useEffect } from "react";
import { START_PATH } from "@/lib/firstVisit";
import { onPageRestored } from "@/lib/onPageRestored";

// Where the Firebase SDK keeps the signed-in account (indexedDBLocalPersistence).
const DB_NAME = "firebaseLocalStorageDb";
const STORE_NAME = "firebaseLocalStorage";
const USER_KEY_PREFIX = "firebase:authUser:";

// Replaces this visit, so Back from the app doesn't return here.
const openApp = () => window.location.replace(START_PATH);
const reload = () => window.location.reload();

/**
 * Takes people who use Tare from the landing page at "/" to the app, in the two
 * cases the server can't see. Draws nothing.
 *
 * - They used Tare before the "started" cookie existed and their session has
 *   ended. This browser still holds their account, so they go on to the app.
 * - They pressed "Start your journal", then Back. Safari shows the landing page
 *   again from memory, without asking the server, so it is loaded afresh.
 */
export function ReturningVisitor({
  path,
  leave = openApp,
  recheck = reload,
}: {
  /** The page's address; the browser's own unless a story sets it. */
  path?: string;
  leave?: () => void;
  recheck?: () => void;
}) {
  useEffect(() => {
    if ((path ?? window.location.pathname) === "/") return onPageRestored(recheck);
  }, [path, recheck]);

  useEffect(() => {
    // /welcome is for everyone, so people who use Tare can stay there.
    if ((path ?? window.location.pathname) !== "/") return;
    // Without cookies /start can't remember anything, so it would only lead back here, forever.
    if (!navigator.cookieEnabled) return;
    let cancelled = false;
    void hasStoredAccount().then((found) => {
      if (found && !cancelled) leave();
    });
    return () => {
      cancelled = true;
    };
  }, [path, leave]);
  return null;
}

/**
 * Whether Firebase's store holds a user, read without loading Firebase. A store
 * with no user doesn't count: cancelling Google sign-in on an invitation leaves one.
 */
function hasStoredAccount(): Promise<boolean> {
  return new Promise((resolve) => {
    const no = () => resolve(false);
    try {
      const open = indexedDB.open(DB_NAME);
      // Fires only when there's no store yet: undo, so looking never creates one.
      open.onupgradeneeded = () => open.transaction?.abort();
      open.onerror = no;
      open.onsuccess = () => {
        const db = open.result;
        try {
          const keys = db.transaction(STORE_NAME).objectStore(STORE_NAME).getAllKeys();
          keys.onsuccess = () => resolve(keys.result.some((key) => String(key).startsWith(USER_KEY_PREFIX)));
          keys.onerror = no;
        } catch {
          no();
        } finally {
          // Takes effect once the read is done, so Firebase is never blocked.
          db.close();
        }
      };
    } catch {
      no();
    }
  });
}
