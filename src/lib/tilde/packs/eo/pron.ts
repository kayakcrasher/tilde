// Esperanto is written exactly as it is said, and the stress always falls on
// the second-to-last vowel, so pronunciation is worked out from the spelling.
import type { Phonetic } from "../../phonetic";

const VOWELS = "aeiou";

/** IPA and an easy English-style respelling for each letter. */
const SOUND: Record<string, { ipa: string; say: string }> = {
  a: { ipa: "a", say: "ah" },
  e: { ipa: "e", say: "eh" },
  i: { ipa: "i", say: "ee" },
  o: { ipa: "o", say: "oh" },
  u: { ipa: "u", say: "oo" },
  b: { ipa: "b", say: "b" },
  c: { ipa: "ts", say: "ts" },
  ĉ: { ipa: "tʃ", say: "ch" },
  d: { ipa: "d", say: "d" },
  f: { ipa: "f", say: "f" },
  g: { ipa: "ɡ", say: "g" },
  ĝ: { ipa: "dʒ", say: "j" },
  h: { ipa: "h", say: "h" },
  ĥ: { ipa: "x", say: "kh" },
  j: { ipa: "j", say: "y" },
  ĵ: { ipa: "ʒ", say: "zh" },
  k: { ipa: "k", say: "k" },
  l: { ipa: "l", say: "l" },
  m: { ipa: "m", say: "m" },
  n: { ipa: "n", say: "n" },
  p: { ipa: "p", say: "p" },
  r: { ipa: "r", say: "r" },
  s: { ipa: "s", say: "s" },
  ŝ: { ipa: "ʃ", say: "sh" },
  t: { ipa: "t", say: "t" },
  ŭ: { ipa: "w", say: "w" },
  v: { ipa: "v", say: "v" },
  z: { ipa: "z", say: "z" },
};

/** Vowel + j / ŭ glides, said as one sound. */
const GLIDES: Record<string, { ipa: string; say: string }> = {
  aj: { ipa: "aj", say: "eye" },
  ej: { ipa: "ej", say: "ay" },
  oj: { ipa: "oj", say: "oy" },
  uj: { ipa: "uj", say: "ooy" },
  aŭ: { ipa: "aw", say: "ow" },
  eŭ: { ipa: "ew", say: "ehw" },
};

/** Split a word into syllables: one vowel each, a lone consonant joins the next vowel. */
function syllables(word: string): string[] {
  const letters = [...word];
  const nuclei: number[] = [];
  letters.forEach((ch, i) => {
    if (VOWELS.includes(ch)) nuclei.push(i);
  });
  if (nuclei.length === 0) return [];
  const cuts: number[] = [];
  for (let n = 0; n < nuclei.length - 1; n += 1) {
    let start = nuclei[n] + 1;
    const end = nuclei[n + 1];
    // A j or ŭ straight after a vowel, before a consonant, belongs to that vowel (kaj-to, aŭ-to).
    if (start < end - 1 && (letters[start] === "j" || letters[start] === "ŭ")) start += 1;
    const gap = end - start;
    // V-V: split between; V-C-V: consonant goes right; clusters: last consonant goes right,
    // except a stop or f + l / r, which start a syllable together (a-pro, ta-blo).
    let cut = gap <= 1 ? start : end - 1;
    if (gap >= 2 && /[lr]/.test(letters[end - 1]) && /[bcĉdfgĝkpt]/.test(letters[end - 2])) cut = end - 2;
    cuts.push(cut);
  }
  const out: string[] = [];
  let from = 0;
  for (const cut of cuts) {
    out.push(letters.slice(from, cut).join(""));
    from = cut;
  }
  out.push(letters.slice(from).join(""));
  return out;
}

function render(syl: string, key: "ipa" | "say"): string {
  let out = "";
  const letters = [...syl];
  for (let i = 0; i < letters.length; i += 1) {
    const pair = letters[i] + (letters[i + 1] ?? "");
    if (GLIDES[pair]) {
      // "eye" after a consonant reads better as "ye": kaj → kye, tajpi → TYE-pee.
      out += key === "say" && pair === "aj" && i > 0 ? "ye" : GLIDES[pair][key];
      i += 1;
    } else out += SOUND[letters[i]]?.[key] ?? letters[i];
  }
  return out;
}

export function pronounceEsperanto(word: string): Phonetic | undefined {
  const clean = word.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
  if (!clean || [...clean].some((ch) => !SOUND[ch])) return undefined;
  const syls = syllables(clean);
  if (syls.length === 0) return undefined;
  const stressed = syls.length - 2;
  const ipa = syls.map((s, i) => (i === stressed ? "ˈ" : "") + render(s, "ipa")).join("");
  const say = syls.map((s, i) => (i === stressed ? render(s, "say").toUpperCase() : render(s, "say"))).join("-");
  return { ipa, say };
}

/** The x-system for keyboards without the hats: cx → ĉ, gx → ĝ, … ux → ŭ. */
export function xSystem(input: string): string {
  const map: Record<string, string> = { c: "ĉ", g: "ĝ", h: "ĥ", j: "ĵ", s: "ŝ", u: "ŭ" };
  return input.replace(/([cghjsu])x/gi, (_, ch: string) => {
    const hat = map[ch.toLowerCase()];
    return ch === ch.toUpperCase() ? hat.toUpperCase() : hat;
  });
}
