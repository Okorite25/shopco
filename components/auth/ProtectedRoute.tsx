"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  authStateEventName,
  isAuthenticated,
} from "@/app/lib/authStorage";

type ProtectedRouteProps = {
  children: React.ReactNode;
  redirectTo?: string;
};

export default function ProtectedRoute({
  children,
  redirectTo = "/auth/login",
}: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const signedIn = await isAuthenticated();
      setAllowed(signedIn);
      if (!signedIn) {
        const next = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
        router.replace(`${redirectTo}${next}`);
      }
    };

    checkAuth();
    window.addEventListener("storage", checkAuth);
    window.addEventListener(authStateEventName, checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener(authStateEventName, checkAuth);
    };
  }, [pathname, redirectTo, router]);

  if (allowed === null) return null;
  if (!allowed) return null;

  return <>{children}</>;
}
