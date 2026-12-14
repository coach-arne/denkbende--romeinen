import { expect, type Page } from '@playwright/test';
import { allLessons } from '@/data/exams';
import { toRoman } from '@/lib/roman';
import type { Question } from '@/types/content';

export const STORAGE_KEY = 'romeinen-oefenen-v1';

const questionsByLesson = (lessonId?: string): Question[] =>
  allLessons.filter((l) => !lessonId || l.id === lessonId).flatMap((l) => l.questions ?? []);

const buttonTexts = async (page: Page): Promise<string[]> =>
  (await page.getByRole('main').getByRole('button').allInnerTexts()).map((t) => t.trim());

/** Zoekt in de leerstof welke vraag er op het scherm staat (op tekst en antwoorden). */
const findQuestion = async (page: Page, text: string, lessonId?: string): Promise<Question | undefined> => {
  const candidates = questionsByLesson(lessonId).filter((q) => q.question === text);
  if (candidates.length <= 1) return candidates[0];
  const shown = await buttonTexts(page);
  return candidates.find((q) => {
    if (q.type === 'match') return q.pairs.every(([left]) => shown.includes(left));
    if (q.type === 'order') return q.items.every((item) => shown.includes(item));
    if (q.type === 'mc') return q.answers.every((a) => shown.includes(a));
    return true;
  });
};

const click = (page: Page, name: string) => page.getByRole('button', { name, exact: true }).click();

const answerGenerated = async (page: Page, text: string, right: boolean): Promise<boolean> => {
  const toRomanMatch = /^Hoe schrijf je (\d+) in Romeinse cijfers\?$/.exec(text);
  const toNumberMatch = /^Welk getal is ([IVXLCDM]+)\?$/.exec(text);
  let correct: string;
  if (toRomanMatch?.[1]) correct = toRoman(Number(toRomanMatch[1]));
  else if (toNumberMatch?.[1]) {
    const numeral = toNumberMatch[1];
    correct = String(Array.from({ length: 3999 }, (_, i) => i + 1).find((n) => toRoman(n) === numeral));
  } else return false;

  if (right) await click(page, correct);
  else {
    const wrong = (await buttonTexts(page)).find((t) => /^[IVXLCDM\d]+$/.test(t) && t !== correct);
    await click(page, wrong ?? correct);
  }
  return true;
};

/** Beantwoordt de vraag op het scherm, goed of fout, en klikt daarna door naar de volgende vraag. */
export const answerCurrentQuestion = async (
  page: Page,
  right: boolean,
  lessonId?: string,
  { advance = true }: { advance?: boolean } = {},
): Promise<Question | undefined> => {
  const text = (await page.getByRole('heading', { level: 2 }).innerText()).trim();
  let answered: Question | undefined;

  if (!(await answerGenerated(page, text, right))) {
    const q = await findQuestion(page, text, lessonId);
    if (!q) throw new Error(`Onbekende vraag op het scherm: ${text}`);
    answered = q;

    if (q.type === 'mc') {
      await click(page, right ? (q.answers[0] as string) : (q.answers[1] as string));
    } else if (q.type === 'tf') {
      const correct = q.value ? 'Waar' : 'Niet waar';
      await click(page, right ? correct : q.value ? 'Niet waar' : 'Waar');
    } else if (q.type === 'match') {
      if (!right) {
        // Twee keer een verkeerde combinatie kiezen telt als fout.
        for (let i = 0; i < 2; i++) {
          await click(page, (q.pairs[0] as [string, string])[0]);
          await click(page, (q.pairs[1] as [string, string])[1]);
        }
      }
      for (const [left, explanation] of q.pairs) {
        await click(page, left);
        await click(page, explanation);
      }
    } else if (q.type === 'order') {
      const order = right ? q.items : [...q.items].reverse();
      for (const item of order) await click(page, item);
    } else {
      throw new Error(`De e2e-hulp kan vraagtype "${q.type}" nog niet beantwoorden: ${q.question}`);
    }
  }

  const next = page.getByRole('button', { name: /^(Volgende vraag|Bekijk je score)$/ });
  await expect(next).toBeVisible();
  if (advance) await next.click();
  return answered;
};

/** Speelt een hele quiz uit; `rightCount` vragen goed, de rest fout. */
export const playQuiz = async (
  page: Page,
  total: number,
  rightCount: number,
  lessonId?: string,
): Promise<void> => {
  for (let i = 0; i < total; i++) {
    await expect(page.getByText(`Vraag ${i + 1} van ${total}`)).toBeVisible();
    await answerCurrentQuestion(page, i < rightCount, lessonId);
  }
};

export const readProgress = (page: Page) =>
  page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), STORAGE_KEY);
