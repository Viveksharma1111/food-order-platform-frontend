import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from "react";
import { AuthContext } from "../../services/auth/auth-context";
import { authService } from "../../services/auth/auth.service";
import { SESSION_INVALIDATED_EVENT } from "../../services/api/client";
import { tokenStorage } from "../../services/api/token-storage";
import type { LoginCredentials, User } from "../../types/api";

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const invalidateSession = () => {
      tokenStorage.clear();
      setUser(null);
      setIsLoading(false);
    };

    window.addEventListener(SESSION_INVALIDATED_EVENT, invalidateSession);
    const restoreSession = async () => {
      if (!tokenStorage.get()) {
        if (isMounted) setIsLoading(false);
        return;
      }

      try {
        const currentUser = await authService.currentUser();
        if (isMounted) setUser(currentUser);
      } catch {
        tokenStorage.clear();
        if (isMounted) setUser(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    void restoreSession();
    return () => {
      isMounted = false;
      window.removeEventListener(SESSION_INVALIDATED_EVENT, invalidateSession);
    };
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const data = await authService.login(credentials);
    tokenStorage.set(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clear();
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, isLoading, login, logout }), [user, isLoading, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
