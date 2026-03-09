import { useEffect, useState } from "react";

type Mode = "focus" | "short" | "long";

const DURATIONS: Record<Mode, number> = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");

  return `${minutes}:${seconds}`;
}

export function Timer() {
  const [mode, setMode] = useState<Mode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(DURATIONS["focus"]);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: number | undefined;

    if (isRunning && secondsLeft > 0) {
      interval = window.setInterval(() => {
        setSecondsLeft((prev) => Math.max(prev - 1, 0));
      }, 1000);
    }

    if (secondsLeft === 0) {
      setIsRunning(false);
    }

    return () => {
      if (interval) {
        window.clearInterval(interval);
      }
    };
  }, [isRunning, secondsLeft]);

  function handleChangeMode(nextMode: Mode) {
    setMode(nextMode);
    setIsRunning(false);
    setSecondsLeft(DURATIONS[nextMode]);
  }

  function handleToggleRunning() {
    if (secondsLeft === 0) {
      setSecondsLeft(DURATIONS[mode]);
    }

    setIsRunning((prev) => !prev);
  }

  function handleReset() {
    setIsRunning(false);
    setSecondsLeft(DURATIONS[mode]);
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex gap-2 rounded-full bg-slate-800 p-1 text-sm">
        <button
          onClick={() => handleChangeMode("focus")}
          className={`px-4 py-2 rounded-full transition-colors ${
            mode === "focus" ? "bg-emerald-500 text-slate-900" : "text-slate-200"
          }`}
        >
          Focus
        </button>
        <button
          onClick={() => handleChangeMode("short")}
          className={`px-4 py-2 rounded-full transition-colors ${
            mode === "short" ? "bg-sky-500 text-slate-900" : "text-slate-200"
          }`}
        >
          Short break
        </button>
        <button
          onClick={() => handleChangeMode("long")}
          className={`px-4 py-2 rounded-full transition-colors ${
            mode === "long" ? "bg-violet-500 text-slate-900" : "text-slate-200"
          }`}
        >
          Long break
        </button>
      </div>

      <div className="flex flex-col items-center gap-4">
        <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
          {mode === "focus"
            ? "Tempo de foco"
            : mode === "short"
              ? "Pausa curta"
              : "Pausa longa"}
        </span>

        <div className="rounded-3xl bg-slate-800 px-10 py-8 shadow-lg shadow-slate-900/40">
          <span className="font-mono text-6xl md:text-7xl lg:text-8xl">
            {formatTime(secondsLeft)}
          </span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleToggleRunning}
            className="rounded-full bg-emerald-500 px-8 py-2 text-sm font-semibold text-slate-900 shadow-md shadow-emerald-500/40 transition hover:bg-emerald-400"
          >
            {isRunning ? "Pausar" : "Iniciar"}
          </button>
          <button
            onClick={handleReset}
            className="rounded-full border border-slate-600 px-6 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
          >
            Resetar
          </button>
        </div>
      </div>
    </div>
  );
}

