"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal as TerminalIcon } from "lucide-react";

interface TerminalHistoryItem {
  command?: string;
  output: string | React.ReactNode;
  type: "input" | "output" | "error" | "system";
}

interface DevTerminalProps {
  onExecuteCommand?: (command: string) => void;
}

export default function DevTerminal({ onExecuteCommand }: DevTerminalProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalHistoryItem[]>([]);
  const [isBooting, setIsBooting] = useState(true);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Boot sequence
  useEffect(() => {
    const bootLines = [
      { text: "INITIALIZING PORTFOLIO MODULES...", delay: 200 },
      { text: "ESTABLISHING GLITCH-FREE CONNECTION...", delay: 500 },
      { text: "LOADING PROFILE: Abhimanyu Chaudhary", delay: 900 },
      { text: "ROLE: Web Developer / CS Graduate", delay: 1300 },
      { text: "LOCATION: Bengaluru, Karnataka, India", delay: 1600 },
      { text: "SYSTEM STATUS: SECURE & OPERATIONAL [100%]", delay: 2000 },
      { text: "TYPE 'help' TO DISCOVER COMMANDS.", delay: 2300 },
    ];

    bootLines.forEach((line) => {
      setTimeout(() => {
        setHistory((prev) => [
          ...prev,
          { output: line.text, type: "system" },
        ]);
        if (line.text.includes("TYPE 'help'")) {
          setIsBooting(false);
        }
      }, line.delay);
    });
  }, []);

  // Listen to right-click blocks from global inline script
  useEffect(() => {
    const handleBlocked = () => {
      setHistory((prev) => [
        ...prev,
        {
          output: "[SECURITY_ALERT]: CONTEXT_MENU_INSPECTION_BLOCKED. ACCESS_DENIED.",
          type: "error",
        },
      ]);
    };
    window.addEventListener("contextmenu-blocked", handleBlocked);
    return () => {
      window.removeEventListener("contextmenu-blocked", handleBlocked);
    };
  }, []);

  // Auto scroll
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleCommand = (cmdText: string) => {
    const trimmed = cmdText.trim().toLowerCase();
    let response: string | React.ReactNode = "";
    let type: "output" | "error" = "output";

    if (onExecuteCommand) {
      onExecuteCommand(trimmed);
    }

    switch (trimmed) {
      case "help":
      case "?":
        response = (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-1">
            <div>
              <span className="text-[#00ff66]">help</span> - Show this terminal helper
            </div>
            <div>
              <span className="text-[#00ff66]">about</span> - Get biographical summary
            </div>
            <div>
              <span className="text-[#00ff66]">skills</span> - View CS & web technologies
            </div>
            <div>
              <span className="text-[#00ff66]">work</span> - Detailed career timeline
            </div>
            <div>
              <span className="text-[#00ff66]">education</span> - College & certifications
            </div>
            <div>
              <span className="text-[#00ff66]">contact</span> - Get secure channels
            </div>
            <div>
              <span className="text-[#00ff66]">clear</span> - Clear terminal logs
            </div>
            <div>
              <span className="text-[#00ff66]">matrix</span> - Engage falling code matrix
            </div>
          </div>
        );
        break;
      case "about":
      case "bio":
        response =
          "Web Developer & Computer Science Engineer. Co-founder of a digital agency, with over 5 years of experience crafting responsive web apps, managing networks, handling risk, and building modern web portals. Energetic about building sleek, functional user interfaces and 3D digital experiences.";
        break;
      case "skills":
      case "tech":
        response = (
          <div className="space-y-2 mt-1">
            <div>
              <span className="text-[#00e5ff] font-bold">[LANGUAGES]:</span> JavaScript (ES6+), HTML5, CSS3, TypeScript, PHP, SQL
            </div>
            <div>
              <span className="text-[#00e5ff] font-bold">[FRONTEND FRAMEWORKS]:</span> React.js, Next.js, Bootstrap, Tailwind CSS, WordPress
            </div>
            <div>
              <span className="text-[#00e5ff] font-bold">[ENGINEERING SKILLS]:</span> Software Engineering, Networking, Risk Analysis, System Maintenance, Graphic Design
            </div>
            <div>
              <span className="text-[#00e5ff] font-bold">[CERTIFICATIONS]:</span> React (Zero to Hero), Frontend Dev, JS Zero to Hero, Certificate in Computer Application
            </div>
          </div>
        );
        break;
      case "work":
      case "experience":
        response = (
          <div className="space-y-4 mt-2 border-l border-[#00e5ff]/30 pl-4 ml-2">
            <div>
              <div className="flex justify-between items-center">
                <span className="text-[#00ff66] font-bold">Web Developer</span>
                <span className="text-xs text-slate-500">2021 - PRESENT</span>
              </div>
              <div className="text-xs text-slate-400">Hapro Media Pvt Ltd, Kathmandu</div>
              <ul className="list-disc list-inside text-sm text-slate-300 mt-1 pl-2">
                <li>Co-founded and managed digital agency (dev & designs).</li>
                <li>Developed and deployed high-performance web applications.</li>
                <li>Collaborated on customized clients solutions with 100% satisfaction.</li>
              </ul>
            </div>
            <div>
              <div className="flex justify-between items-center">
                <span className="text-[#00ff66] font-bold">Senior Computer Engineer</span>
                <span className="text-xs text-slate-500">2018 - 2021</span>
              </div>
              <div className="text-xs text-slate-400">Electromac Solar Systems, Parwanoo, HP</div>
              <ul className="list-disc list-inside text-sm text-slate-300 mt-1 pl-2">
                <li>Supervised company digital projects and website development.</li>
                <li>Handled risk assessment, network maintenance, and software audits.</li>
                <li>Created graphic designs for online marketing campaigns.</li>
              </ul>
            </div>
            <div>
              <div className="flex justify-between items-center">
                <span className="text-[#00ff66] font-bold">IT Professional</span>
                <span className="text-xs text-slate-500">2013 - 2014</span>
              </div>
              <div className="text-xs text-slate-400">IT Nepal Pvt Ltd, Kathmandu</div>
              <ul className="list-disc list-inside text-sm text-slate-300 mt-1 pl-2">
                <li>Telecom user data management and verification.</li>
              </ul>
            </div>
          </div>
        );
        break;
      case "education":
      case "school":
        response = (
          <div className="space-y-3 mt-2">
            <div>
              <span className="text-[#00e5ff] font-bold">Kurukshetra University</span> - B.E. Computer Science Engineering (2014 - 2018)
            </div>
            <div>
              <span className="text-[#00e5ff] font-bold">Rajarshi Janak Higher Secondary</span> - Grade XI/XII PCMC (2011 - 2013)
            </div>
            <div>
              <span className="text-[#00e5ff] font-bold">Shishu Gyan Nikunja Boarding High School</span> - Grade X (2011)
            </div>
          </div>
        );
        break;
      case "contact":
      case "email":
        response = (
          <div className="space-y-1 mt-1">
            <div>
              <span className="text-[#00ff66]">Email:</span>{" "}
              <a href="mailto:meabhi868@gmail.com" className="underline hover:text-white">
                meabhi868@gmail.com
              </a>
            </div>
            <div>
              <span className="text-[#00ff66]">LinkedIn:</span>{" "}
              <a
                href="https://www.linkedin.com/in/selfmadeabhimanyu/"
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-white"
              >
                linkedin.com/in/selfmadeabhimanyu
              </a>
            </div>
            <div>
              <span className="text-[#00ff66]">Mobile:</span> 8929144639
            </div>
            <div>
              <span className="text-[#00ff66]">Address:</span> Whitefield, Bangalore, India
            </div>
          </div>
        );
        break;
      case "clear":
      case "cls":
        setHistory([]);
        return;
      case "matrix":
        response = <MatrixRainEffect />;
        break;
      default:
        response = `Command not found: '${trimmed}'. Type 'help' for options.`;
        type = "error";
    }

    setHistory((prev) => [...prev, { command: cmdText, output: response, type }]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
    setInput("");
  };

  // Allow clicking on other sections of the website to run terminal commands
  useEffect(() => {
    const handleGlobalTrigger = (e: CustomEvent<string>) => {
      handleCommand(e.detail);
    };

    window.addEventListener("trigger-terminal-command" as any, handleGlobalTrigger);
    return () => {
      window.removeEventListener("trigger-terminal-command" as any, handleGlobalTrigger);
    };
  }, []);

  return (
    <div
      onClick={focusInput}
      className="cyber-panel p-4 font-mono text-sm h-[400px] flex flex-col justify-between cursor-text border border-[#00e5ff]/35 relative crt-screen pulse-cyber"
      style={{
        boxShadow: "0 0 15px rgba(0, 229, 255, 0.1), inset 0 0 10px rgba(0, 0, 0, 0.9)",
        background: "rgba(6, 6, 8, 0.95)",
      }}
    >
      {/* Terminal Title Bar */}
      <div className="flex justify-between items-center border-b border-[#00e5ff]/20 pb-2 mb-2 select-none">
        <div className="flex items-center gap-2 text-[#00e5ff] font-hud text-xs font-bold tracking-wider">
          <TerminalIcon className="w-4 h-4" />
          <span>DECS_SHELL_V2.11.EXE</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600/60 border border-red-500"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-600/60 border border-yellow-500"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-600/60 border border-green-500"></span>
        </div>
      </div>

      {/* Terminal logs */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 scrollbar-thin">
        {history.map((item, index) => (
          <div key={index} className="leading-relaxed">
            {item.command && (
              <div className="flex items-center gap-2">
                <span className="text-[#00ff66]">&gt;</span>
                <span className="text-white font-medium">{item.command}</span>
              </div>
            )}
            <div
              className={`pl-4 ${
                item.type === "error"
                  ? "text-red-400"
                  : item.type === "system"
                  ? "text-[#00e5ff]/60 font-semibold"
                  : "text-slate-200"
              }`}
            >
              {item.output}
            </div>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Input */}
      <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-[#00e5ff]/15 pt-2 mt-2">
        <span className="text-[#00ff66] font-bold">&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isBooting}
          className="flex-1 bg-transparent border-none outline-none text-[#00ff66] font-mono caret-transparent focus:ring-0 focus:outline-none placeholder-slate-700"
          placeholder={isBooting ? "Booting cores..." : "Type 'help'..."}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />
        {/* Custom flashing caret */}
        {!isBooting && (
          <span className="w-2 h-4 bg-[#00ff66] animate-pulse -ml-[100%] absolute" style={{ left: `${(input.length + 2) * 8.4 + 16}px` }}></span>
        )}
      </form>
    </div>
  );
}

// Matrix falling rain effect in text inside the terminal
function MatrixRainEffect() {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@&";
    const generateLine = () => {
      let line = "";
      for (let i = 0; i < 60; i++) {
        line += chars[Math.floor(Math.random() * chars.length)] + " ";
      }
      return line;
    };

    setLines([generateLine(), generateLine(), generateLine(), generateLine(), generateLine()]);

    const interval = setInterval(() => {
      setLines((prev) => [generateLine(), ...prev.slice(0, 4)]);
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-xs text-[#00ff66] font-mono opacity-80 leading-tight py-2 select-none overflow-hidden h-24">
      {lines.map((line, idx) => (
        <div key={idx} className="whitespace-pre overflow-hidden text-ellipsis">{line}</div>
      ))}
    </div>
  );
}
