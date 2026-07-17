import type { CupLetter } from "../data/quiz";
import { CUP_PICK } from "../data/quiz";
import { FadeImage } from "./FadeImage";
import { OptionButton } from "./OptionButton";
import { ScreenShell } from "./PhoneFrame";

export function CupPickScreen({
  selectedLetter,
  onPick,
}: {
  selectedLetter?: CupLetter | null;
  onPick: (letter: CupLetter) => void;
}) {
  return (
    <ScreenShell>
      <FadeImage
        src={CUP_PICK.image}
        alt="แก้ว 5 ใบให้เลือก"
        width={2360}
        height={1226}
        className="w-full"
      />
      <p className="text-[15px] leading-relaxed text-balance">{CUP_PICK.prompt}</p>
      <div className="flex w-full flex-col gap-3">
        {CUP_PICK.options.map((option) => (
          <OptionButton
            key={option.letter}
            selected={option.letter === selectedLetter}
            onClick={() => onPick(option.letter)}
          >
            {option.label}
          </OptionButton>
        ))}
      </div>
    </ScreenShell>
  );
}
