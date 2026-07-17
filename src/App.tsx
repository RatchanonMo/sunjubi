import { useCallback } from "react";
import { useQuiz } from "./hooks/useQuiz";
import { useBgm } from "./hooks/useBgm";
import { PhoneFrame } from "./components/PhoneFrame";
import { StepTransition } from "./components/StepTransition";
import { LandingScreen } from "./components/LandingScreen";
import { BeatScreen } from "./components/BeatScreen";
import { QuestionScreen } from "./components/QuestionScreen";
import { CupPickScreen } from "./components/CupPickScreen";
import { ResultScreen } from "./components/ResultScreen";
import { REVEAL_BEAT } from "./data/quiz";

export default function App() {
  const {
    step,
    stepIndex,
    canGoBack,
    advance,
    goBack,
    answerQuestion,
    pickCup,
    restart,
    result,
    answersById,
    cupChoice,
    questionNumber,
    totalQuestions,
  } = useQuiz();

  const { start: startBgm, muted, toggleMuted } = useBgm();

  const handleStart = useCallback(() => {
    startBgm();
    advance();
  }, [startBgm, advance]);

  return (
    <PhoneFrame
      onBack={canGoBack ? goBack : undefined}
      muted={muted}
      onToggleMuted={toggleMuted}
    >
      <StepTransition stepKey={stepIndex}>
        {step.kind === "landing" && <LandingScreen onStart={handleStart} />}

        {(step.kind === "story" || step.kind === "transition") && (
          <BeatScreen
            image={step.beat.image}
            lines={step.beat.lines}
            cta={step.beat.cta}
            onNext={advance}
          />
        )}

        {step.kind === "question" && (
          <QuestionScreen
            question={step.question}
            questionNumber={questionNumber}
            totalQuestions={totalQuestions}
            selectedFlavor={answersById[step.question.id]}
            onAnswer={answerQuestion}
          />
        )}

        {step.kind === "cuppick" && (
          <CupPickScreen selectedLetter={cupChoice} onPick={pickCup} />
        )}

        {step.kind === "reveal" && (
          <BeatScreen
            image={REVEAL_BEAT.image}
            lines={REVEAL_BEAT.lines}
            cta={REVEAL_BEAT.cta}
            onNext={advance}
            pulse
          />
        )}

        {step.kind === "result" && <ResultScreen result={result} onRestart={restart} />}
      </StepTransition>
    </PhoneFrame>
  );
}
