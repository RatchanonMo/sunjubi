import { ArrowLeft, Volume2, VolumeX } from "lucide-react";
import type { ReactNode } from "react";

export function PhoneFrame({
  children,
  onBack,
  muted,
  onToggleMuted,
}: {
  children: ReactNode;
  onBack?: () => void;
  muted?: boolean;
  onToggleMuted?: () => void;
}) {
  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-md flex-col bg-cream">
      {onBack && (
        <button
          onClick={onBack}
          aria-label="ย้อนกลับ"
          className="absolute top-4 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cocoa/10 text-cocoa transition-transform duration-150 ease-out hover:bg-cocoa/20 active:scale-[0.92]"
        >
          <ArrowLeft size={20} strokeWidth={2} />
        </button>
      )}
      {onToggleMuted && (
        <button
          onClick={onToggleMuted}
          aria-label={muted ? "เปิดเสียง" : "ปิดเสียง"}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cocoa/10 text-cocoa transition-transform duration-150 ease-out hover:bg-cocoa/20 active:scale-[0.92]"
        >
          {muted ? <VolumeX size={20} strokeWidth={2} /> : <Volume2 size={20} strokeWidth={2} />}
        </button>
      )}
      <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
      <div className="shrink-0 bg-cocoa py-2 text-center text-xs tracking-wide text-cream">
        art by sunjubi.art
      </div>
    </div>
  );
}

export function ScreenShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-6 px-6 py-10 text-center">
      {children}
    </div>
  );
}
