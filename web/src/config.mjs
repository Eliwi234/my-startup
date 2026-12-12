import path from "node:path";
import { fileURLToPath } from "node:url";

export const WEB_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const PUBLIC_DIR = path.join(WEB_ROOT, "public");
export const DATA_DIR = process.env.NEXORA_DATA_DIR ? path.resolve(process.env.NEXORA_DATA_DIR) : path.join(WEB_ROOT, "data");
export const PORT = Number(process.env.PORT || 4173);
export const IS_PRODUCTION = process.env.NODE_ENV === "production";

// Idle lifetime per role, in hours (SRS session policy).
export const IDLE_HOURS = { STU: 24, PAR: 24, TEA: 8, SUP: 0.5, CNT: 0.5, SUPP: 0.5, FIN: 0.5, ADM: 0.5 };

export const COOKIES = {
  session: "nexora_session",
  mfa: "nexora_mfa",
  pick: "nexora_pick",
  lang: "nexora_lang",
  demo: "nexora_demo",
};

export const LOGIN_LOCK = { attempts: 5, windowMs: 15 * 60 * 1000 };
