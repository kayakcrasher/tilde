// Consistency checks for every language pack: run with `npm run check:packs`.
import { PACKS, activate } from "../src/lib/tilde/lang";
import { answerOf, choicesFor, fold, formsOf, gradeTyped, sentence } from "../src/lib/tilde/engine";
import { gradeWords, lessonsInOrder, makeLesson, makeTestOut, type Exercise } from "../src/lib/tilde/tree";

/** Problems in one generated exercise (lessons are random, so they're generated many times). */
function exerciseProblems(e: Exercise): string[] {
  const out: string[] = [];
  // Options are compared exactly, so only true repeats are a problem (máthair vs m'athair is a fair test).
  const uniq = (xs: string[]) => new Set(xs.map((x) => x.toLowerCase())).size === xs.length;
  switch (e.kind) {
    case "pick-en":
      if (!e.options.includes(e.p.en) || !uniq(e.options)) out.push(`pick-en "${e.p.t}": ${e.options.join(" / ")}`);
      break;
    case "pick-t":
    case "listen":
      if (!e.options.some((o) => o.t === e.p.t) || !uniq(e.options.map((o) => o.t)) || !uniq(e.options.map((o) => o.en)))
        out.push(`${e.kind} "${e.p.en}": ${e.options.map((o) => o.t).join(" / ")}`);
      if (e.kind === "pick-t" && e.pics && new Set(e.options.map((o) => o.pic)).size !== e.options.length) out.push(`pick-t "${e.p.en}": repeated picture`);
      break;
    case "tiles-t":
    case "tiles-en": {
      const bank = [...e.bank];
      for (const w of e.target) {
        const i = bank.indexOf(w);
        if (i < 0) out.push(`${e.kind} "${e.p.t}": tile ${w} missing`);
        else bank.splice(i, 1);
      }
      // A spare tile must not grade as a target word, or the "wrong" answer passes.
      for (const w of bank) if (e.target.some((t) => fold(t) === fold(w))) out.push(`${e.kind} "${e.p.t}": spare tile "${w}" passes for a target word`);
      if (!gradeWords(e.target, e.target).exact) out.push(`${e.kind} "${e.p.t}": target not exact`);
      break;
    }
    case "match":
      if (!uniq(e.pairs.map((p) => p.t)) || !uniq(e.pairs.map((p) => p.en))) out.push(`match: repeated pair`);
      break;
  }
  return out;
}

let problems = 0;
const fail = (code: string, msg: string) => {
  problems += 1;
  console.log(`[${code}] ${msg}`);
};

for (const p of PACKS) {
  activate(p.code);
  const ids = new Set<string>();
  for (const item of p.items) {
    if (ids.has(item.id)) fail(p.code, `duplicate item id ${item.id}`);
    ids.add(item.id);
    if (!p.tenses.includes(item.tense)) fail(p.code, `${item.id}: unknown tense ${item.tense}`);
    if (item.person < 0 || item.person >= p.persons.length) fail(p.code, `${item.id}: bad person ${item.person}`);
    let answer = "";
    try {
      answer = answerOf(item);
    } catch (e) {
      fail(p.code, `${item.id}: ${(e as Error).message}`);
      continue;
    }
    if (!answer) fail(p.code, `${item.id}: empty answer`);
    const choices = choicesFor(item);
    if (choices.length < 4) fail(p.code, `${item.id}: only ${choices.length} choices`);
    if (new Set(choices.map((c) => c.toLowerCase())).size !== choices.length) fail(p.code, `${item.id}: repeated choice ${choices.join(" / ")}`);
    if (!gradeTyped(answer, answer, formsOf(item.verb)).ok) fail(p.code, `${item.id}: own answer graded wrong`);
    for (const c of choices) if (c !== answer && gradeTyped(c, answer, choices).ok) fail(p.code, `${item.id}: distractor ${c} graded right`);
    if (!choices.includes(answer)) fail(p.code, `${item.id}: answer missing from choices`);
    if (!item.en.trim()) fail(p.code, `${item.id}: no English`);
    if (/\s{2,}/.test(sentence(item, answer))) fail(p.code, `${item.id}: double space in "${sentence(item, answer)}"`);
  }
  for (const [verb, table] of Object.entries(p.forms)) {
    for (const [tense, row] of Object.entries(table ?? {})) {
      if (!row || row.length !== 6 || row.some((f) => !f)) fail(p.code, `forms ${verb} ${tense}: incomplete row`);
    }
  }
  for (const tense of p.tenses) {
    const guide = p.guides[tense];
    if (!guide) {
      fail(p.code, `no guide for ${tense}`);
      continue;
    }
    for (const col of guide.columns) if (!p.forms[col.verb]?.[tense]) fail(p.code, `guide ${tense}: column verb ${col.verb} has no table`);
  }
  const vocabIds = new Set<string>();
  for (const v of p.vocab) {
    if (vocabIds.has(v.id)) fail(p.code, `duplicate vocab id ${v.id}`);
    vocabIds.add(v.id);
    if (v.kind === "verb" && !p.forms[v.word]) fail(p.code, `vocab verb ${v.word} has no table`);
  }
  const storyIds = new Set<string>();
  for (const s of p.stories) {
    if (storyIds.has(s.id)) fail(p.code, `duplicate story id ${s.id}`);
    storyIds.add(s.id);
    for (const q of s.questions) {
      if (new Set(q.options).size !== 4) fail(p.code, `story ${s.id}: repeated option in "${q.q}"`);
    }
  }
  const lessonIds = new Set<string>();
  for (const unit of p.course) {
    if (unit.lessons.length === 0) fail(p.code, `unit ${unit.id} has no lessons`);
    for (const lesson of unit.lessons) {
      if (lessonIds.has(lesson.id)) fail(p.code, `duplicate lesson id ${lesson.id}`);
      lessonIds.add(lesson.id);
      if (lesson.phrases.length < 2) fail(p.code, `lesson ${lesson.id}: fewer than 2 phrases`);
      const seen = new Set<string>();
      for (const ph of lesson.phrases) {
        if (!ph.t.trim() || !ph.en.trim()) fail(p.code, `lesson ${lesson.id}: empty phrase`);
        if (seen.has(ph.en.toLowerCase())) fail(p.code, `lesson ${lesson.id}: two phrases mean "${ph.en}"`);
        seen.add(ph.en.toLowerCase());
      }
    }
  }
  if (p.code === "eo") {
    // Esperanto has no q, w, x or y: any of those is a typo (or a missing hat).
    const texts = [
      ...p.items.map((i) => `${i.before} ${answerOf(i)} ${i.after}`),
      ...p.course.flatMap((u) => u.lessons.flatMap((l) => l.phrases.map((ph) => ph.t))),
      ...p.stories.map((st) => st.text),
      ...p.vocab.map((v) => v.word),
    ];
    for (const text of texts) {
      if (/[qwxy]/i.test(text)) fail(p.code, `not Esperanto spelling: "${text}"`);
      for (const word of text.split(/[\s,.!?:;—“”()]+/)) {
        if (/^\p{L}+$/u.test(word) && !p.pronounce?.(word)) fail(p.code, `can't pronounce "${word}"`);
      }
    }
  }
  const found = new Set<string>();
  const flat = lessonsInOrder();
  for (let run = 0; run < 25; run += 1) {
    for (const l of flat) for (const replay of [false, true]) for (const e of makeLesson(l.index, replay, run % 2 === 0)) exerciseProblems(e).forEach((x) => found.add(`lesson ${l.id}: ${x}`));
    p.course.forEach((_, ui) => {
      const test = makeTestOut(ui, run % 2 === 0);
      if (test.length < 12) found.add(`test-out unit ${ui + 1}: only ${test.length} questions`);
      for (const e of test) exerciseProblems(e).forEach((x) => found.add(`test-out unit ${ui + 1}: ${x}`));
    });
  }
  for (const x of found) fail(p.code, x);
  console.log(`${p.code}: ${p.items.length} sentences, ${Object.keys(p.forms).length} verbs, ${p.vocab.length} words, ${p.stories.length} stories, ${lessonIds.size} lessons`);
}

if (problems) {
  console.log(`\n${problems} problem(s)`);
  process.exit(1);
}
console.log("\nAll packs consistent.");
