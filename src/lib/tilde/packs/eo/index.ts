import type { Forms, Guide, Pack, Row, Tense } from "../../types";
import { COURSE } from "./course";
import { ITEMS } from "./items";
import { pronounceEsperanto, xSystem } from "./pron";
import { STORIES } from "./stories";
import { VERBS, VOCAB } from "./vocab";

const TENSES = ["prezenco", "pasinteco", "futuro", "kondicionalo", "volitivo"] as const;

/** Each tense is one ending on the stem, the same for every person. */
const ENDING: Record<(typeof TENSES)[number], string> = {
  prezenco: "as",
  pasinteco: "is",
  futuro: "os",
  kondicionalo: "us",
  volitivo: "u",
};

const stemOf = (verb: string) => verb.slice(0, -1);

/** Esperanto has no irregular verbs, so every table is generated from the infinitive. */
const FORMS: Forms = Object.fromEntries(
  [...new Set([...VERBS.map(([verb]) => verb), ...ITEMS.map((item) => item.verb)])].map((verb) => [
    verb,
    Object.fromEntries(TENSES.map((tense) => [tense, Array(6).fill(stemOf(verb) + ENDING[tense]) as unknown as Row])),
  ]),
);

const TITLES: Record<string, string> = {
  prezenco: "Prezenco · -as",
  pasinteco: "Pasinteco · -is",
  futuro: "Futuro · -os",
  kondicionalo: "Kondicionalo · -us",
  volitivo: "Volitivo · -u",
};

const SAME = "The same for every person.";

const GUIDES: Record<Tense, Guide> = {
  prezenco: {
    tense: "prezenco",
    title: "Prezenco",
    english: "I speak · I'm speaking",
    use: "Now, habits and things that are always true: “Mi loĝas en Parizo.” It also covers “I've been … for”: “Mi lernas Esperanton de unu jaro.”",
    build: "Drop the -i of the infinitive and add -as.",
    columns: [
      { label: "to be", verb: "esti" },
      { label: "to speak", verb: "paroli" },
      { label: "to eat", verb: "manĝi" },
    ],
    tableNote: `Grey = the stem. ${SAME}`,
    watch: [
      { label: "One form for everyone", detail: "mi parolas, vi parolas, ŝi parolas, ni parolas, ili parolas. Only the pronoun tells you who." },
      { label: "Questions with ĉu", detail: "Put ĉu in front for a yes/no question: Ĉu vi parolas Esperanton?" },
      { label: "The -n on the object", detail: "The thing you eat, see or want takes -n: Mi manĝas panon. Mi vidas la maron." },
    ],
  },
  pasinteco: {
    tense: "pasinteco",
    title: "Pasinteco",
    english: "I spoke · I have spoken",
    use: "Anything in the past: finished events, and what used to happen. One past tense does the work of English “spoke”, “was speaking” and “have spoken”.",
    build: "Drop the -i and add -is.",
    columns: [
      { label: "to be", verb: "esti" },
      { label: "to go", verb: "iri" },
      { label: "to see", verb: "vidi" },
    ],
    tableNote: `Grey = the stem. ${SAME}`,
    watch: [
      { label: "No helper verbs", detail: "English “I have eaten” is just Mi manĝis — no “have” needed. Mi jam manĝis = I've already eaten." },
      { label: "Time words", detail: "hieraŭ (yesterday), lastan semajnon (last week), antaŭ du jaroj (two years ago)." },
      { label: "Weather", detail: "Weather verbs have no subject at all: Pluvis — it rained. Neĝis — it snowed." },
    ],
  },
  futuro: {
    tense: "futuro",
    title: "Futuro",
    english: "I will speak · I'm going to speak",
    use: "Plans, promises and predictions: “Morgaŭ mi telefonos al vi.” After kiam (when) and se (if), Esperanto uses the future when the event is still to come.",
    build: "Drop the -i and add -os.",
    columns: [
      { label: "to be", verb: "esti" },
      { label: "to come", verb: "veni" },
      { label: "to do", verb: "fari" },
    ],
    tableNote: `Grey = the stem. ${SAME}`,
    watch: [
      { label: "Kiam … -os", detail: "English says “when I arrive”, Esperanto says “when I will arrive”: Mi skribos, kiam mi alvenos." },
      { label: "No “going to”", detail: "-os covers both “I'll go” and “I'm going to go”: Mi iros." },
      { label: "Time words", detail: "morgaŭ (tomorrow), venontsemajne (next week), post du horoj (in two hours)." },
    ],
  },
  kondicionalo: {
    tense: "kondicionalo",
    title: "Kondicionalo",
    english: "I would speak · if I spoke",
    use: "“Would”, polite requests and unreal “if” sentences: “Se mi havus tempon, mi venus.”",
    build: "Drop the -i and add -us.",
    columns: [
      { label: "to be", verb: "esti" },
      { label: "to be able", verb: "povi" },
      { label: "to want", verb: "voli" },
    ],
    tableNote: `Grey = the stem. ${SAME}`,
    watch: [
      { label: "Both halves take -us", detail: "English says “if I had…, I would…”. Esperanto uses -us on both sides: Se mi havus monon, mi aĉetus aŭton." },
      { label: "Polite requests", detail: "Ĉu vi povus…? (could you…?), Mi volus… (I'd like…)." },
      { label: "Should, ought to", detail: "devus = should: Vi devus ripozi — you should rest." },
    ],
  },
  volitivo: {
    tense: "volitivo",
    title: "Volitivo",
    english: "speak! · let's speak · that he speak",
    use: "Commands, “let's…”, and wishes after ke (that): “Venu!”, “Ni iru!”, “Mi volas, ke vi restu.”",
    build: "Drop the -i and add -u.",
    columns: [
      { label: "to come", verb: "veni" },
      { label: "to go", verb: "iri" },
      { label: "to be", verb: "esti" },
    ],
    tableNote: `Grey = the stem. ${SAME}`,
    watch: [
      { label: "Commands", detail: "Leave out vi: Venu! (come!), Atendu! (wait!). Ne before it for “don't”: Ne timu! (don't be afraid!)." },
      { label: "Let's", detail: "Ni + -u: Ni iru! (let's go!). Ĉu ni…-u? asks “shall we…?”: Ĉu ni manĝu?" },
      { label: "Wishes with ke", detail: "After wanting or asking, the second verb takes -u: Mi volas, ke vi venu — I want you to come." },
      { label: "Please", detail: "Bonvolu + infinitive is the polite “please”: Bonvolu sidiĝi." },
    ],
  },
};

/** Rotate a list by a number taken from the item id, so each sentence gets its own mix of wrong answers. */
function rotate<T>(list: T[], seed: string): T[] {
  let n = 0;
  for (const ch of seed) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
  const k = list.length ? n % list.length : 0;
  return [...list.slice(k), ...list.slice(0, k)];
}

export const esperanto: Pack = {
  code: "eo",
  name: "Esperanto",
  native: "Esperanto",
  storageKey: "tilde-eo-v1",
  persons: ["mi", "vi", "li/ŝi", "ni", "vi (pl.)", "ili"],
  tenses: TENSES,
  tenseTitle: (tense) => TITLES[tense] ?? tense,
  levels: {
    facil: { native: "Facila", help: "The present (-as), with the verb, tense and person shown." },
    medio: { native: "Meza", help: "Past (-is) and future (-os). You get the verb and the tense." },
    dificil: { native: "Malfacila", help: "“Would” (-us) and commands and wishes (-u). No hints — go by the English." },
  },
  forms: FORMS,
  items: ITEMS,
  stories: STORIES,
  course: COURSE,
  vocab: VOCAB,
  guides: GUIDES,
  accentKeys: ["ĉ", "ĝ", "ĥ", "ĵ", "ŝ", "ŭ"],
  markWord: "hat",
  notice: {
    title: "Esperanto is new in Tilde",
    body:
      "Every verb in Esperanto is regular, so the conjugation tables are exact, and pronunciation is worked out from the spelling. The sentences, lessons and stories are new, though, and haven't been checked by a fluent speaker yet. Audio plays only if your device has an Esperanto voice, and there's no speaking practice. No hats on your keyboard? Type an x after the letter: cx → ĉ, ux → ŭ.",
  },
  speechLang: "eo",
  speakTab: false,
  pronounce: pronounceEsperanto,
  typing: xSystem,
  openers: /^$/,
  isIrregular: () => false,
  split: (verb, tense, form) => {
    const stem = stemOf(verb);
    return form.startsWith(stem) ? [stem, form.slice(stem.length)] : [form, ""];
  },
  // Every person shares one form, so offer the other tenses and the bare infinitive instead.
  distractors: (item, answer) =>
    rotate(
      [item.verb, ...TENSES.map((t) => FORMS[item.verb]?.[t]?.[0] ?? "")].filter((f) => f && f !== answer),
      item.id,
    ),
  display: (_verb, _tense, _person, form) => form,
};
