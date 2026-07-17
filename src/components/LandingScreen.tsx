import { Button } from "./Button";
import { FadeImage } from "./FadeImage";

export function LandingScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-8 px-6 py-10 text-center">
      <FadeImage
        src="/story/opening.webp"
        alt="ม๋าไหนใช่คุณณณ"
        width={2160}
        height={3840}
        className="w-full max-w-[280px]"
      />
      <Button onClick={onStart}>ตัวไหนใช่ล่ะ</Button>
    </div>
  );
}
