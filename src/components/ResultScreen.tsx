import { useCallback } from "react";
import { FLAVORS, MA_GALLERY, type FlavorKey } from "../data/quiz";
import { downloadImageAsPng } from "../lib/downloadAsPng";
import { Button } from "./Button";
import { FadeImage } from "./FadeImage";

export function ResultScreen({
  result,
  onRestart,
}: {
  result: FlavorKey;
  onRestart: () => void;
}) {
  const flavor = FLAVORS[result];

  const handleSave = useCallback(() => {
    downloadImageAsPng(flavor.image, `ma-nai-chai-khun-${result}.png`).catch((err) => {
      console.error("Failed to save image as PNG", err);
    });
  }, [flavor.image, result]);

  return (
    <div className="flex h-full flex-col">
      <FadeImage
        src={flavor.image}
        alt={`ม๋า${flavor.name}`}
        width={1080}
        height={1920}
        className="w-full"
      />
      <div className="flex flex-col gap-3 px-6 py-6">
        <Button onClick={handleSave}>เซฟภาพกัน</Button>
        <Button variant="secondary" onClick={onRestart}>
          ขอลองอีก
        </Button>
      </div>

      <div className="flex flex-col gap-4 px-6 pb-10">
        <h3 className="text-center text-sm font-semibold text-cocoa-soft">
          ม๋าทุกตัวในเมืองนี้
        </h3>
        {MA_GALLERY.map((src) => (
          <FadeImage
            key={src}
            src={src}
            alt=""
            width={2160}
            height={1000}
            loading="lazy"
            className="w-full rounded-2xl"
          />
        ))}
      </div>
    </div>
  );
}
