import GlobalLoading from "@/components/global-loader";
import { useProfileData } from "@/hooks/queries/use-profile-data";
import supabase from "@/lib/supabase";
import { useIsSessionLoaded, useSession, useSetSession } from "@/store/session";
import type { ReactNode } from "react";
import React from "react";

export default function SessionProvider({ children }: { children: ReactNode }) {
  const session = useSession();
  const setSession = useSetSession();
  const isSessionLoaded = useIsSessionLoaded();

  // isPending과는 다르게 query가 실행중일때만 true로 바뀐다.
  const { data: profile, isLoading: isProfileLoading } = useProfileData(
    session?.user.id,
  );

  React.useEffect(() => {
    supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
    });
  }, []);

  if (!isSessionLoaded) {
    return <GlobalLoading />;
  }
  if (isProfileLoading) {
    return <GlobalLoading />;
  }
  return children;
}
