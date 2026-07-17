import type { CupLetter, FlavorKey } from "../data/quiz";

const STORAGE_KEY = "ma-quiz-state-v1";

export interface StoredQuizState {
  stepIndex: number;
  answersById: Record<number, FlavorKey>;
  cupChoice: CupLetter | null;
}

export function loadQuizState(): StoredQuizState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredQuizState>;
    if (typeof parsed.stepIndex !== "number" || typeof parsed.answersById !== "object") {
      return null;
    }
    return {
      stepIndex: parsed.stepIndex,
      answersById: parsed.answersById ?? {},
      cupChoice: parsed.cupChoice ?? null,
    };
  } catch {
    return null;
  }
}

export function saveQuizState(state: StoredQuizState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable (private mode, quota exceeded) - the quiz still
    // works for the session, it just won't survive a refresh.
  }
}

export function clearQuizState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
