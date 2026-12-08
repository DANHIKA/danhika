"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { setRefCookie } from "@/lib/referral";

export default function RefCapture() {
  const params = useSearchParams();
  useEffect(() => {
    const ref = params.get("ref");
    if (ref) setRefCookie(ref);
  }, [params]);
  return null;
}
