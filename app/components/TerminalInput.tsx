import { useEffect, useRef } from "react";

interface TerminalInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export function TerminalInput({
  value,
  onChange,
  onSubmit,
  onKeyDown,
  inputRef,
}: TerminalInputProps) {
  useEffect(() => {
    const handleFocus = () => inputRef.current?.focus();
    document.addEventListener("click", handleFocus);
    return () => document.removeEventListener("click", handleFocus);
  }, [inputRef]);

  return (
    <div className="flex items-center">
      <span className="text-retro-text mr-2 shrink-0">
        bunnavoit@portfolio:~$
      </span>
      <div className="relative grow">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onSubmit();
            }
            onKeyDown(e);
          }}
          className="w-full bg-transparent border-none outline-none text-retro-accent font-inherit caret-transparent p-0 m-0"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
        <span
          className="absolute pointer-events-none"
          style={{
            left: `${value.length}ch`,
            top: 0,
          }}
        >
          <span className="cursor-blink">▉</span>
        </span>
      </div>
    </div>
  );
}
