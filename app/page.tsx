"use client";

import React, { Suspense, useEffect, useState } from "react";

const AuthApp = React.lazy(() => import("auth/App"));
const DashboardApp = React.lazy(() => import("dashboard/App"));

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    window.addEventListener("AUTH_SUCCESS", (e: any) => {
      setUser(e.detail.user);
    });
  }, []);

  return (
    <Suspense fallback={<p>Loading...</p>}>
      {!user ? <AuthApp /> : <DashboardApp />}
    </Suspense>
  );
}
