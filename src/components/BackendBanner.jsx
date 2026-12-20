import React, { useEffect, useState } from "react";
import { isMockMode } from "@/api/mock/enabled";
import { checkSupabaseReachable } from "@/api/supabase/browser";
import { t } from "@/lib/i18n";

export default function BackendBanner() {
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (isMockMode) return undefined;
    let cancelled = false;
    checkSupabaseReachable().then((result) => {
      if (!cancelled) setDown(!result.ok);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!down) return null;

  return (
    <div className="bg-destructive/10 border-b border-destructive/20 text-destructive">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
        <p className="text-sm font-medium">{t("errors.backendDownTitle")}</p>
        <p className="text-sm mt-0.5 text-destructive/90">{t("errors.backendDownText")}</p>
      </div>
    </div>
  );
}
