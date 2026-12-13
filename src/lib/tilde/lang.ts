import { create } from "zustand";
import { persist } from "zustand/middleware";
import { german } from "./packs/de";
import { esperanto } from "./packs/eo";
import { irish } from "./packs/ga";
import { spanish } from "./packs/es";
import type { Pack } from "./types";

export const PACKS: Pack[] = [spanish, german, irish, esperanto];

export type LangCode = Pack["code"];

let active: Pack = spanish;

/** The language pack everything currently reads from. */
export function pack(): Pack {
  return active;
}

/** Speech practice needs both a voice and speech recognition for the language. */
export function hasSpeakTab(p: Pack): boolean {
  return Boolean(p.speechLang) && p.speakTab !== false;
}

export function packFor(code: string): Pack {
  return PACKS.find((p) => p.code === code) ?? spanish;
}

export function activate(code: string): Pack {
  active = packFor(code);
  return active;
}

/** Which language is selected; remembered on this device. */
export const useLang = create<{ code: LangCode; setCode: (code: LangCode) => void }>()(
  persist((set) => ({ code: "es", setCode: (code) => set({ code }) }), { name: "tilde-lang" }),
);
