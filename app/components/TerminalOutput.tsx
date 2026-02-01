import { Typewriter } from "./Typewriter";

export interface TerminalLine {
  type: "input" | "output" | "error";
  content: React.ReactNode;
  id: string;
}

interface TerminalOutputProps {
  lines: TerminalLine[];
}

export function TerminalOutput({ lines }: TerminalOutputProps) {
  return (
    <div className="flex flex-col gap-1 mb-2">
      {lines.map((line) => (
        <div key={line.id} className="wrap-break-word">
          {line.type === "input" ? (
            <div className="flex">
              <span className="text-retro-text mr-2 shrink-0">
                bunnavoit@portfolio:~$
              </span>
              <span className="text-retro-accent">{line.content}</span>
            </div>
          ) : (
            <div
              className={`${
                line.type === "error" ? "text-red-500" : "text-retro-text"
              } whitespace-pre-wrap`}
            >
              {typeof line.content === "string" ? (
                <Typewriter text={line.content} speed={5} />
              ) : (
                line.content
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
