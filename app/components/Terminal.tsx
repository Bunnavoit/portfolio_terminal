import { useState, useRef, useEffect } from "react";
import { TerminalInput } from "./TerminalInput";
import { TerminalOutput, type TerminalLine } from "./TerminalOutput";
import { portfolioData } from "../data/portfolio";
import { COMMANDS, THEMES } from "../data/constants";
import { MatrixRain } from "./MatrixRain";

export function Terminal() {
  const [showMatrix, setShowMatrix] = useState(false);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      type: "output",
      content: (
        <div className="whitespace-pre font-mono text-xs sm:text-sm md:text-base leading-none text-retro-accent">
          {`
  ____             _    __       _ _       
 |  _ \\ ___  _ __| |_ / _| ___ | (_) ___  
 | |_) / _ \\| '__| __| |_ / _ \\| | |/ _ \\ 
 |  __/ (_) | |  | |_|  _| (_) | | | (_) |
 |_|   \\___/|_|   \\__|_|  \\___/|_|_|\\___/ 
                                          
Welcome to portfolio-terminal v1.0.0
Type 'help' to see available commands.
Type 'matrix' to toggle the matrix rain effect.
`}
        </div>
      ),
      id: "welcome",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const applyTheme = (themeName: string) => {
    const theme = THEMES[themeName];
    if (theme) {
      document.documentElement.style.setProperty("--color-retro-bg", theme.bg);
      document.documentElement.style.setProperty(
        "--color-retro-text",
        theme.text
      );
      document.documentElement.style.setProperty(
        "--color-retro-dim",
        theme.dim
      );
      document.documentElement.style.setProperty(
        "--color-retro-accent",
        theme.accent
      );
      return true;
    }
    return false;
  };

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim();
    const [command, ...args] = trimmedCmd.split(/\s+/);
    const lowerCmd = command?.toLowerCase();

    const newLine: TerminalLine = {
      type: "input",
      content: trimmedCmd,
      id: Date.now().toString() + "-input",
    };

    let responseLines: TerminalLine[] = [];

    switch (lowerCmd) {
      case "help":
        responseLines.push({
          type: "output",
          content: `Available commands:
  help      - Show this help message
  about     - About me
  skills    - My technical skills
  projects  - List of projects
  open <n>  - Open project details (e.g., open 1)
  contact   - Contact information
  clear     - Clear the terminal
  theme     - Change theme (classic, amber, cyberpunk, hacker)
  whoami    - Current user
  date      - Current date/time
  gui       - Launch graphical interface
  powerby   - Print build/author info
  `,
          id: Date.now().toString() + "-help",
        });
        break;

      case "theme":
        const themeName = args[0]?.toLowerCase();
        if (themeName && applyTheme(themeName)) {
          responseLines.push({
            type: "output",
            content: `Theme changed to ${themeName}.`,
            id: Date.now().toString() + "-theme",
          });
        } else {
          responseLines.push({
            type: "output",
            content: `Usage: theme <name>\nAvailable themes: ${Object.keys(THEMES).join(", ")}`,
            id: Date.now().toString() + "-theme-help",
          });
        }
        break;

      case "matrix":
        setShowMatrix((prev) => !prev);
        responseLines.push({
          type: "output",
          content: `Matrix rain effect ${!showMatrix ? "enabled" : "disabled"}.`,
          id: Date.now().toString() + "-matrix",
        });
        break;

      case "whoami":
        responseLines.push({
          type: "output",
          content: "bunnavoit",
          id: Date.now().toString() + "-whoami",
        });
        break;

      case "date":
        responseLines.push({
          type: "output",
          content: new Date().toString(),
          id: Date.now().toString() + "-date",
        });
        break;

      case "gui":
        responseLines.push({
          type: "output",
          content: "Initializing GUI...",
          id: Date.now().toString() + "-gui-start",
        });
        setTimeout(() => {
          setLines((prev) => [
            ...prev,
            {
              type: "error",
              content:
                "Error: GUI module corrupted. Please stick to the terminal.",
              id: Date.now().toString() + "-gui-error",
            },
          ]);
        }, 1000);
        break;

      case "sudo":
        responseLines.push({
          type: "error",
          content:
            "Permission denied: You are not in the sudoers file. This incident will be reported.",
          id: Date.now().toString() + "-sudo",
        });
        break;

      case "about":
        responseLines.push({
          type: "output",
          content: portfolioData.about,
          id: Date.now().toString() + "-about",
        });
        break;

      case "skills":
        const skillsOutput = `
 Frontend:
  ${portfolioData.skills.frontend.join(", ")}

 Backend:
  ${portfolioData.skills.backend.join(", ")}

 Tools:
  ${portfolioData.skills.tools.join(", ")}
`;
        responseLines.push({
          type: "output",
          content: skillsOutput,
          id: Date.now().toString() + "-skills",
        });
        break;

      case "projects":
        const projectsList = portfolioData.projects
          .map(
            (p) =>
              `[${p.id}] ${p.title}
    Stack: ${p.stack}
    ${p.description}`
          )
          .join("\n\n");
        responseLines.push({
          type: "output",
          content: projectsList + "\n\nType 'open <number>' to see details.",
          id: Date.now().toString() + "-projects",
        });
        break;

      case "open":
        const projectId = parseInt(args[0]);
        const project = portfolioData.projects.find((p) => p.id === projectId);

        if (project) {
          responseLines.push({
            type: "output",
            content: `
Project: ${project.title}
----------------------------------------
${project.details}

Link: ${project.link}
`,
            id: Date.now().toString() + "-project-details",
          });
        } else {
          responseLines.push({
            type: "error",
            content: `Error: Project ${args[0]} not found. Type 'projects' to see the list.`,
            id: Date.now().toString() + "-error",
          });
        }
        break;

      case "contact":
        responseLines.push({
          type: "output",
          content: `
Email:    ${portfolioData.contact.email}
GitHub:   ${portfolioData.contact.github}
LinkedIn: ${portfolioData.contact.linkedin}
Telegram: ${portfolioData.contact.telegram}

> Hint: Type 'download cv' to get my resume (simulated).
`,
          id: Date.now().toString() + "-contact",
        });
        break;

      case "clear":
        setLines([]);
        return;

      case "powerby": {
        const name = `
 _____                                                                                                   _____ 
( ___ )                                                                                                 ( ___ )
 |   |~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~|   | 
 |   |                                                                                                   |   | 
 |   |   _  __ ___   ____     _     _       ____   _   _  _   _  _   _     _ __     __ ___  ___  _____   |   | 
 |   |  | |/ // _ \\ / ___|   / \\   | |     | __ ) | | | || \\ | || \\ | |   / \\\\ \\   / // _ \\|_ _||_   _|  |   | 
 |   |  | ' /| | | |\\___ \\  / _ \\  | |     |  _ \\ | | | ||  \\| ||  \\| |  / _ \\\\ \\ / /| | | || |   | |    |   | 
 |   |  | . \\| |_| | ___) |/ ___ \\ | |___  | |_) || |_| || |\\  || |\\  | / ___ \\\\ V / | |_| || |   | |    |   | 
 |   |  |_|\\_\\\\___/ |____//_/   \\_\\|_____| |____/  \\___/ |_| \\_||_| \\_|/_/   \\_\\\\_/   \\___/|___|  |_|    |   | 
 |   |                                                                                                   |   | 
 |___|~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~|___| 
(_____)                                                                                                 (_____)
`;

        responseLines.push({
          type: "output",
          content: (
            <div className="overflow-x-auto max-w-full">
              <pre className="font-mono whitespace-pre leading-none text-retro-accent">
                {name}
              </pre>
            </div>
          ),
          id: Date.now().toString() + "-powerby",
        });
        break;
      }

      case "":
        break;

      default:
        responseLines.push({
          type: "error",
          content: `Command not found: ${lowerCmd}. Type 'help' for available commands.`,
          id: Date.now().toString() + "-error",
        });
    }

    setLines((prev) => [...prev, newLine, ...responseLines]);
    setHistory((prev) => [...prev, trimmedCmd]);
    setHistoryIndex(-1);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const newIndex =
          historyIndex === -1
            ? history.length - 1
            : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInputValue(history[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = Math.min(history.length - 1, historyIndex + 1);
        if (historyIndex === history.length - 1) {
          setHistoryIndex(-1);
          setInputValue("");
        } else {
          setHistoryIndex(newIndex);
          setInputValue(history[newIndex]);
        }
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = COMMANDS.find((cmd) =>
        cmd.startsWith(inputValue.toLowerCase())
      );
      if (match) {
        setInputValue(match);
      }
    }
  };

  return (
    <div className="w-full max-w-225 mx-auto h-[80vh] flex flex-col bg-retro-bg border-4  relative overflow-hidden">
      {showMatrix && <MatrixRain />}
      <div className="bg-retro-dim p-2 flex items-center border-b-4 border-retro-dim z-10 relative">
        <div className="flex gap-2 mr-4">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="font-pixel text-xs text-retro-text uppercase tracking-widest">
          portfolio-terminal
        </div>
      </div>

      <div
        className="grow p-4 overflow-y-auto font-terminal text-lg crt-glow z-10 relative"
        onClick={() => inputRef.current?.focus()}
      >
        <TerminalOutput lines={lines} />
        <TerminalInput
          value={inputValue}
          onChange={setInputValue}
          onSubmit={() => handleCommand(inputValue)}
          onKeyDown={handleKeyDown}
          inputRef={inputRef}
        />
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
