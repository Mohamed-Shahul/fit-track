import { useCallback, useEffect, useState } from "react";
import { getUser, peekUser, refreshUser } from "./user-service";

/**
 * Loads the signed-in user.
 * `refresh: true` shows the cached copy at once and re-reads it in the background.
 */
const useUser = ({ refresh = false } = {}) => {
  const [user, setUser] = useState(() => peekUser({ settled: !refresh }));
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    let active = true;
    setError(null);
    (refresh ? refreshUser() : getUser())
      .then((result) => active && result && setUser(result))
      .catch((err) => {
        console.error("Could not load user:", err);
        if (active) setError(err);
      });
    return () => {
      active = false;
    };
  }, [refresh]);

  useEffect(() => load(), [load]);

  return { user, error, isLoading: !user && !error, retry: load };
};

export default useUser;
