export function ProgressBar({ current, total }: { current: number; total: number }) {
  const percent = Math.min(100, Math.round((current / total) * 100));
  return (
    <div className="w-full">
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-cocoa/15"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`คำถามที่ ${current} จาก ${total}`}
      >
        <div
          className="h-full rounded-full bg-cocoa transition-[width] duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-1.5 text-right text-xs text-cocoa-soft">
        {current} / {total}
      </p>
    </div>
  );
}
