import type { FlavorKey, Question } from "../data/quiz";
import { OptionButton } from "./OptionButton";
import { ProgressBar } from "./ProgressBar";
import { ScreenShell } from "./PhoneFrame";

export function QuestionScreen({
  question,
  questionNumber,
  totalQuestions,
  selectedFlavor,
  onAnswer,
}: {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedFlavor?: FlavorKey;
  onAnswer: (questionId: number, flavor: FlavorKey) => void;
}) {
  return (
    <ScreenShell>
      <ProgressBar current={questionNumber} total={totalQuestions} />
      <h2 className="text-lg leading-snug font-semibold text-balance whitespace-pre-line">
        {question.prompt}
      </h2>
      <div className="flex w-full flex-col gap-3">
        {question.options.map((option) => (
          <OptionButton
            key={option.label}
            selected={option.flavor === selectedFlavor}
            onClick={() => onAnswer(question.id, option.flavor)}
          >
            {option.label}
          </OptionButton>
        ))}
      </div>
    </ScreenShell>
  );
}
