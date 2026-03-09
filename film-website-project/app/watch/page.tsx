"use client";

import dynamic from "next/dynamic";
import React from "react";

// import the Watch UI component you edited
const WatchUI = dynamic(() => import("@/components/ui/watch").then(m => m.default || m.Watch), { ssr: false });

export default function Page() {
  return <WatchUI />;
}
