import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ALL_QUESTIONS,
  CUP_PICK,
  FLAVORS,
  OPENING_STORY,
  QUESTIONS_1,
  QUESTIONS_2,
  QUESTIONS_3,
  REVEAL_BEAT,
  TRANSITION_6,
  TRANSITION_7,
  scoreFlavors,
  type CupLetter,
  type FlavorKey,
  type Question,
  type StoryBeat,
} from "../data/quiz";
import { preloadImage } from "../lib/preload";
import { clearQuizState, loadQuizState, saveQuizState } from "../lib/storage";

export type Step =
  | { kind: "landing" }
  | { kind: "story"; beat: StoryBeat }
  | { kind: "transition"; beat: StoryBeat }
  | { kind: "question"; question: Question }
  | { kind: "cuppick" }
  | { kind: "reveal" }
  | { kind: "result" };

// Hoisted once at module scope: this sequence never changes at runtime,
// so it must not be rebuilt on every render.
const FLOW: Step[] = [
  { kind: "landing" },
  ...OPENING_STORY.map((beat): Step => ({ kind: "story", beat })),
  ...QUESTIONS_1.map((question): Step => ({ kind: "question", question })),
  { kind: "transition", beat: TRANSITION_6 },
  ...QUESTIONS_2.map((question): Step => ({ kind: "question", question })),
  { kind: "transition", beat: TRANSITION_7 },
  ...QUESTIONS_3.map((question): Step => ({ kind: "question", question })),
  { kind: "cuppick" },
  { kind: "reveal" },
  { kind: "result" },
];

const TOTAL_QUESTIONS = ALL_QUESTIONS.length;

function clampStepIndex(index: number) {
  return Math.min(Math.max(index, 0), FLOW.length - 1);
}

export function useQuiz() {
  const [stepIndex, setStepIndex] = useState(() =>
    clampStepIndex(loadQuizState()?.stepIndex ?? 0),
  );
  const [answersById, setAnswersById] = useState<Record<number, FlavorKey>>(
    () => loadQuizState()?.answersById ?? {},
  );
  const [cupChoice, setCupChoice] = useState<CupLetter | null>(
    () => loadQuizState()?.cupChoice ?? null,
  );

  const step = FLOW[stepIndex];

  // Persist progress so a page refresh resumes on the same step with the
  // same answers instead of losing them.
  useEffect(() => {
    saveQuizState({ stepIndex, answersById, cupChoice });
  }, [stepIndex, answersById, cupChoice]);

  // Result images are small (~70-90KB) and there are only 13 of them, so warm
  // the cache for all of them up front rather than waiting to know the answer.
  useEffect(() => {
    Object.values(FLAVORS).forEach((flavor) => preloadImage(flavor.image));
  }, []);

  // Fetch the very next screen's artwork ahead of time so it's already
  // decoded by the time the user taps through to it.
  useEffect(() => {
    const next = FLOW[stepIndex + 1];
    if (!next) return;
    if (next.kind === "story" || next.kind === "transition") preloadImage(next.beat.image);
    if (next.kind === "cuppick") preloadImage(CUP_PICK.image);
    if (next.kind === "reveal") preloadImage(REVEAL_BEAT.image);
  }, [stepIndex]);

  const advance = useCallback(() => {
    setStepIndex((i) => clampStepIndex(i + 1));
  }, []);

  const goBack = useCallback(() => {
    setStepIndex((i) => clampStepIndex(i - 1));
  }, []);

  const answerQuestion = useCallback((questionId: number, flavor: FlavorKey) => {
    setAnswersById((prev) => ({ ...prev, [questionId]: flavor }));
    setStepIndex((i) => clampStepIndex(i + 1));
  }, []);

  const pickCup = useCallback((letter: CupLetter) => {
    setCupChoice(letter);
    setStepIndex((i) => clampStepIndex(i + 1));
  }, []);

  const restart = useCallback(() => {
    setAnswersById({});
    setCupChoice(null);
    setStepIndex(0);
    clearQuizState();
  }, []);

  const result = useMemo(
    () => scoreFlavors(Object.values(answersById), cupChoice),
    [answersById, cupChoice],
  );

  const questionNumber = step.kind === "question" ? step.question.id : 0;

  return {
    step,
    stepIndex,
    canGoBack: stepIndex > 0,
    advance,
    goBack,
    answerQuestion,
    pickCup,
    restart,
    result,
    answersById,
    cupChoice,
    questionNumber,
    totalQuestions: TOTAL_QUESTIONS,
  };
}
