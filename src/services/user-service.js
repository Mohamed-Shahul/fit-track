// Single source of truth for the signed-in user's document.
const loadQueries = () => import("../firebase/queries");

const FRESH_MS = 10 * 1000;

let cache = null; // { email, id, details, fetchedAt }
let inFlight = null; // { email, promise }

const currentEmail = () => localStorage.getItem("USER_EMAIL");

const storeUser = (row) => {
  cache = {
    email: row.EMAIL,
    id: row.id,
    details: row.DETAILS || {},
    fetchedAt: Date.now(),
  };
  return cache;
};

const cachedUser = () => (cache?.email === currentEmail() ? cache : null);

/** Starts downloading the Firestore SDK without waiting for it. */
export const preloadDatabase = () => {
  loadQueries().catch(() => {});
};

/** The cached user, or null when there is none. `settled` also rejects a copy that is being refreshed. */
export const peekUser = ({ settled = false } = {}) =>
  settled && inFlight ? null : cachedUser();

/** Re-reads the user from the server, falling back to the cached copy on failure. */
export const refreshUser = () => {
  const email = currentEmail();
  if (inFlight?.email === email) return inFlight.promise;

  const cached = cachedUser();
  if (cached && Date.now() - cached.fetchedAt < FRESH_MS) {
    return Promise.resolve(cached);
  }

  const request = { email };
  request.promise = (async () => {
    try {
      const { findUserByEmail } = await loadQueries();
      const row = await findUserByEmail(email);
      if (!row) throw new Error("Account not found");
      // Ignore the answer if the user logged out while it was loading.
      return inFlight === request ? storeUser(row) : null;
    } catch (error) {
      const fallback = cachedUser();
      if (fallback) return fallback;
      throw error;
    } finally {
      if (inFlight === request) inFlight = null;
    }
  })();
  inFlight = request;
  return request.promise;
};

/** The cached user when available, otherwise a server read. */
export const getUser = () => {
  const ready = peekUser({ settled: true });
  return ready ? Promise.resolve(ready) : refreshUser();
};

export const clearUser = () => {
  cache = null;
  inFlight = null;
};

/** Returns the user's name and email, or null when the credentials do not match. */
export const authenticate = async (email, password) => {
  const { findUserByEmail } = await loadQueries();
  const row = await findUserByEmail(email);
  if (!row || row.PASSWORD !== password) return null;
  storeUser(row);
  return { name: row.USER_NAME, email: row.EMAIL };
};

/** Returns false when the email is already registered. */
export const registerUser = async ({ name, email, password, mobileNo }) => {
  const { findUserByEmail, createUser } = await loadQueries();
  if (await findUserByEmail(email)) return false;
  await createUser({
    USER_NAME: name,
    EMAIL: email,
    PASSWORD: password,
    MOBILE_NO: mobileNo,
    CREATED_AT: new Date(),
    DETAILS: {},
  });
  return true;
};

const setCachedDetails = (details) => {
  if (cache) cache = { ...cache, details };
};

/** Writes one day of one split. The cache is updated first so other screens see it immediately. */
export const saveDay = async (split, day, value) => {
  const user = await getUser();
  setCachedDetails({
    ...user.details,
    [split]: { ...user.details[split], [day]: value },
  });
  const { writeDetails } = await loadQueries();
  await writeDetails(user.id, [split, day], value);
};

export const saveSplit = async (split, value) => {
  const user = await getUser();
  const { writeDetails } = await loadQueries();
  await writeDetails(user.id, [split], value);
  setCachedDetails({ ...cache?.details, [split]: value });
};

export const deleteSplit = async (split) => {
  const user = await getUser();
  const { removeDetails } = await loadQueries();
  await removeDetails(user.id, [split]);
  const { [split]: removed, ...rest } = cache?.details || {};
  setCachedDetails(rest);
};
