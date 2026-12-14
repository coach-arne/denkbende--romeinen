/** Uitkomst van één beantwoorde vraag. */
export type AnswerOutcome = {
  ok: boolean;
  /** Alleen bij koppelvragen: aantal keer verkeerd gekozen. */
  misses?: number;
};
