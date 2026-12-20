// Constantes compartidas de Appoyo Mutuo — iconos flat (lucide-react)
import {
  Carrot, Home, Hammer, HeartHandshake, BookOpen, Leaf, Palette, Users,
  Coins, Clock, MapPin, Lightbulb, Sprout, Search, Zap, CheckCircle2, Puzzle,
} from "lucide-react";
import { t } from "@/lib/i18n";

const AREA_DEFS = {
  subsistencia: { Icon: Carrot, color: "#3C9D5B" },
  vivienda: { Icon: Home, color: "#C43A4A" },
  trabajo: { Icon: Hammer, color: "#E57A2E" },
  cuidados: { Icon: HeartHandshake, color: "#C04A93" },
  educacion: { Icon: BookOpen, color: "#7453C8" },
  salud: { Icon: Leaf, color: "#2D9AA8" },
  ocio: { Icon: Palette, color: "#D9B326" },
  comunidad: { Icon: Users, color: "#5B6478" },
};

const STATUS_DEFS = {
  idea: { Icon: Sprout, tone: "muted" },
  buscando: { Icon: Search, tone: "accent" },
  activandose: { Icon: Zap, tone: "accent" },
  funcionando: { Icon: CheckCircle2, tone: "green" },
  necesita_piezas: { Icon: Puzzle, tone: "amber" },
};

const CONTRIBUTION_DEFS = {
  dinero: { Icon: Coins },
  tiempo: { Icon: Clock },
  espacio: { Icon: MapPin },
  conocimiento: { Icon: Lightbulb },
};

function localizedMap(defs, prefix) {
  const out = {};
  for (const key of Object.keys(defs)) {
    Object.defineProperty(out, key, {
      enumerable: true,
      get() {
        return { ...defs[key], label: t(`${prefix}.${key}`) };
      },
    });
  }
  return out;
}

export const AREAS = localizedMap(AREA_DEFS, "catalog.areas");
export const STATUSES = localizedMap(STATUS_DEFS, "catalog.statuses");
export const CONTRIBUTIONS = localizedMap(CONTRIBUTION_DEFS, "catalog.contributions");

export function areaMeta(key) {
  return AREAS[key] || { label: key, Icon: Puzzle, color: "#9A9A9A" };
}
export function statusMeta(key) {
  return STATUSES[key] || { label: key, Icon: Puzzle, tone: "muted" };
}
export function contributionMeta(key) {
  return CONTRIBUTIONS[key] || { label: key, Icon: Puzzle };
}
