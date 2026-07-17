import { Button } from "./Button";
import { FadeImage } from "./FadeImage";

export function BeatScreen({
  image,
  lines,
  cta,
  onNext,
  pulse = false,
}: {
  image: string;
  lines: string[];
  cta: string;
  onNext: () => void;
  pulse?: boolean;
}) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-6 px-6 py-10 text-center">
      <FadeImage
        src={image}
        alt=""
        width={2360}
        height={1226}
        className={`w-full rounded-2xl ${pulse ? "animate-pulse-soft" : ""}`}
      />
      <div className="flex flex-col items-center gap-4">
        {lines.map((line) => (
          <p key={line} className="text-[15px] leading-relaxed text-balance">
            {line}
          </p>
        ))}
      </div>
      <Button onClick={onNext}>{cta}</Button>
    </div>
  );
}
