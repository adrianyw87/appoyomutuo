import { t } from "@/lib/i18n";

export function friendlyError(err, fallbackKey = "errors.generic") {
  const msg = String(err?.message || err || "");
  if (/failed to fetch|networkerror|load failed|err_name_not_resolved|unreachable/i.test(msg)) {
    return t("errors.supabaseUnreachable");
  }
  return msg || t(fallbackKey);
}
