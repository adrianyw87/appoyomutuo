import es from "@/locales/es.json";

/** Catálogo vivo (no copiar el JSON: Vite puede actualizar el binding en HMR). */
export const catalogs = {
  get es() {
    return es;
  },
};

let currentLang = "es";

/**
 * Traducción con interpolación {{var}}.
 * Claves con punto: t("home.hero.title")
 */
export function t(key, vars) {
  const parts = String(key).split(".");
  let node = catalogs[currentLang] || catalogs.es;
  for (const part of parts) {
    if (node == null || typeof node !== "object") {
      node = undefined;
      break;
    }
    node = node[part];
  }
  let text = typeof node === "string" ? node : key;
  if (vars && typeof text === "string") {
    text = text.replace(/\{\{(\w+)\}\}/g, (_, name) =>
      vars[name] != null ? String(vars[name]) : ""
    );
  }
  return text;
}

export function getLang() {
  return currentLang;
}

/** Array de un bloque (ej. principios.items) */
export function tList(key) {
  const parts = String(key).split(".");
  let node = catalogs[currentLang] || catalogs.es;
  for (const part of parts) {
    if (node == null || typeof node !== "object") return [];
    node = node[part];
  }
  return Array.isArray(node) ? node : [];
}
