"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "../store/authStore";

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const { refresh, user, loading } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  // Run refresh once on mount
  useEffect(() => {
    refresh();
  }, [refresh]);

  // Redirect only when not loading, no user, and not already on /login
  useEffect(() => {
    if (!loading && !user && pathname !== "/login") {
      router.push("/login");
    }
  }, [user, loading, router, pathname]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return <>{children}</>;
}
