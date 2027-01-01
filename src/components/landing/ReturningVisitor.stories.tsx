import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, waitFor } from "storybook/test";
import { ReturningVisitor } from "./ReturningVisitor";

const DB_NAME = "firebaseLocalStorageDb";
const STORE_NAME = "firebaseLocalStorage";

const done = <T,>(request: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

/** Firebase's store as its SDK leaves it, holding `keys`; null for no store at all. */
async function setStore(keys: string[] | null) {
  await done(indexedDB.deleteDatabase(DB_NAME));
  if (!keys) return;
  const open = indexedDB.open(DB_NAME, 1);
  open.onupgradeneeded = () => open.result.createObjectStore(STORE_NAME, { keyPath: "fbase_key" });
  const db = await done(open);
  const store = db.transaction(STORE_NAME, "readwrite").objectStore(STORE_NAME);
  await Promise.all(keys.map((key) => done(store.put({ fbase_key: key, value: {} }))));
  db.close();
}

/** Long enough for the read to finish, for the stories where nothing should happen. */
const settle = () => new Promise((resolve) => setTimeout(resolve, 300));

/*
 * Draws nothing: each story sets this browser's storage, then checks whether the
 * visitor is sent on to the app.
 */
const meta = {
  title: "Landing/ReturningVisitor",
  component: ReturningVisitor,
  args: { path: "/", leave: fn(), recheck: fn() },
  beforeEach: () => () => setStore(null),
} satisfies Meta<typeof ReturningVisitor>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Used Tare before the marker, session ended: on to the app. */
export const AccountFound: Story = {
  beforeEach: () => setStore(["firebase:authUser:test-key:[DEFAULT]"]),
  play: async ({ args }) => {
    await waitFor(() => expect(args.leave).toHaveBeenCalledOnce());
  },
};

/** Cancelling Google on an invitation leaves a store with no account in it. */
export const StoreWithoutAccount: Story = {
  beforeEach: () => setStore([]),
  play: async ({ args }) => {
    await settle();
    await expect(args.leave).not.toHaveBeenCalled();
  },
};

/** A new visitor: stays, and looking doesn't create the store. */
export const NoStore: Story = {
  beforeEach: () => setStore(null),
  play: async ({ args }) => {
    await settle();
    await expect(args.leave).not.toHaveBeenCalled();
    await expect((await indexedDB.databases()).map((db) => db.name)).not.toContain(DB_NAME);
  },
};

/** Storage blocked by the browser: the landing page stays. */
export const StorageUnreadable: Story = {
  beforeEach: () => {
    const open = IDBFactory.prototype.open;
    IDBFactory.prototype.open = () => {
      throw new DOMException("Blocked", "SecurityError");
    };
    return () => {
      IDBFactory.prototype.open = open;
    };
  },
  play: async ({ args }) => {
    await settle();
    await expect(args.leave).not.toHaveBeenCalled();
  },
};

/** Cookies blocked: leaving would only lead back here, over and over. */
export const CookiesBlocked: Story = {
  beforeEach: async () => {
    await setStore(["firebase:authUser:test-key:[DEFAULT]"]);
    Object.defineProperty(navigator, "cookieEnabled", { value: false, configurable: true });
    return () => {
      Reflect.deleteProperty(navigator, "cookieEnabled");
    };
  },
  play: async ({ args }) => {
    await settle();
    await expect(args.leave).not.toHaveBeenCalled();
  },
};

const restoreFromMemory = () => window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));

/** Start, then Back: Safari brings the page back from memory, so the server is asked again. */
export const BackAfterStarting: Story = {
  play: async ({ args }) => {
    await settle();
    await expect(args.recheck).not.toHaveBeenCalled();
    restoreFromMemory();
    await expect(args.recheck).toHaveBeenCalledOnce();
  },
};

/** /welcome is for everyone: someone with an account can read it. */
export const AtWelcome: Story = {
  args: { path: "/welcome" },
  beforeEach: () => setStore(["firebase:authUser:test-key:[DEFAULT]"]),
  play: async ({ args }) => {
    await settle();
    restoreFromMemory();
    await expect(args.leave).not.toHaveBeenCalled();
    await expect(args.recheck).not.toHaveBeenCalled();
  },
};
