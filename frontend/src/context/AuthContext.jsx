
import { useEffect, useState } from "react";
import { missingSupabaseVariables, supabase } from "../lib/supabase";
import { AuthContext } from "./AuthContextValue";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      return undefined;
    }

    let mounted = true;

    supabase.auth.getSession()
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error) console.error("Session error:", error);
        setUser(data?.session?.user ?? null);
        setLoading(false);
      })
      .catch((error) => {
        if (!mounted) return;
        console.error("Session error:", error);
        setUser(null);
        setLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ?? null);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function signup(email, password, name) {
    if (!supabase) {
      throw new Error("Supabase is not configured.");
    }

    return supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    });
  }

  async function login(email, password) {
    if (!supabase) {
      throw new Error("Supabase is not configured.");
    }

    return supabase.auth.signInWithPassword({
      email,
      password,
    });
  }

  async function logout() {
    if (!supabase) {
      throw new Error("Supabase is not configured.");
    }

    return supabase.auth.signOut();
  }

  if (missingSupabaseVariables.length > 0) {
    return (
      <div className="setup-screen" role="alert">
        <main className="setup-card">
          <h1>DAYFLOW AI needs configuration</h1>
          <p>
            The app is online, but its Supabase connection is not configured.
            Add the following environment variables to the Vercel project and
            redeploy:
          </p>
          <ul>
            {missingSupabaseVariables.map((variable) => (
              <li key={variable}><code>{variable}</code></li>
            ))}
          </ul>
          <p className="setup-help">
            In Vercel, open <strong>Project Settings → Environment Variables</strong>
            and add them for Production.
          </p>
        </main>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, signup, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
