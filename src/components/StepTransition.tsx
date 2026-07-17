import { useEffect, useRef, useState, type ReactNode } from "react";

// Must match the .animate-step-out duration in index.css.
const EXIT_DURATION_MS = 300;

export function StepTransition({ stepKey, children }: { stepKey: number; children: ReactNode }) {
  const [shown, setShown] = useState({ key: stepKey, node: children });
  const [exiting, setExiting] = useState(false);
  const pending = useRef<{ key: number; node: ReactNode } | null>(null);

  useEffect(() => {
    if (stepKey === shown.key) return;
    pending.current = { key: stepKey, node: children };
    setExiting(true);
    const timer = window.setTimeout(() => {
      if (pending.current) {
        setShown(pending.current);
        pending.current = null;
      }
      setExiting(false);
    }, EXIT_DURATION_MS);
    return () => window.clearTimeout(timer);
    // Only the step key should retrigger the exit/enter sequence.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepKey]);

  return (
    <div key={shown.key} className={`h-full ${exiting ? "animate-step-out" : "animate-step-in"}`}>
      {shown.node}
    </div>
  );
}
