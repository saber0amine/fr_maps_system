import { UserSession } from "@/src/models/types";
import { authService } from "@/src/services/auth";
import { storage, storageKeys } from "@/src/utils/storage";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const DEFAULT_BASE_URL = "http://172.20.10.2:8080";

type AuthContextValue = {
  session: UserSession | null;
  baseUrl: string;
  isReady: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    username: string,
    email: string,
    password: string,
  ) => Promise<void>;
  logout: () => Promise<void>;
  updateBaseUrl: (value: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<UserSession | null>(null);
  const [baseUrl, setBaseUrl] = useState(DEFAULT_BASE_URL);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    (async () => {
      const [savedSession, savedBaseUrl] = await Promise.all([
        storage.get<UserSession>(storageKeys.session),
        storage.get<string>(storageKeys.baseUrl),
      ]);
      if (savedBaseUrl) setBaseUrl(savedBaseUrl);
      if (savedSession) setSession(savedSession);
      setIsReady(true);
    })();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      baseUrl,
      isReady,
      login: async (email, password) => {
        const response = await authService.login(baseUrl, email, password);
        const nextSession: UserSession = { ...response, baseUrl };
        setSession(nextSession);
        await storage.set(storageKeys.session, nextSession);
      },
      register: async (username, email, password) => {
        const response = await authService.register(
          baseUrl,
          username,
          email,
          password,
        );
        const nextSession: UserSession = { ...response, baseUrl };
        setSession(nextSession);
        await storage.set(storageKeys.session, nextSession);
      },
      logout: async () => {
        setSession(null);
        await storage.remove(storageKeys.session);
      },
      updateBaseUrl: async (value) => {
        const normalized = value.trim().replace(/\/$/, "");
        setBaseUrl(normalized);
        await storage.set(storageKeys.baseUrl, normalized);
        if (session) {
          const nextSession = { ...session, baseUrl: normalized };
          setSession(nextSession);
          await storage.set(storageKeys.session, nextSession);
        }
      },
    }),
    [session, baseUrl, isReady],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
