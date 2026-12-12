import { Check } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";

export function ContactSuccess({ onReset }: { onReset: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div className="flex flex-col items-start py-6 md:py-12">
      <span className="flex size-14 items-center justify-center rounded-full bg-accent text-canvas">
        <Check aria-hidden size={28} strokeWidth={2.5} />
      </span>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-7 text-[34px] leading-tight outline-none"
      >
        Thanks, message sent.
      </h2>
      <p className="mt-3 text-lg text-secondary">
        I&apos;ll read it and reply by email.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/#work">Back to my work</Button>
        <Button variant="secondary" onClick={onReset}>
          Send another
        </Button>
      </div>
    </div>
  );
}
