import type React from "react";
import { useState } from "react";

type Task = {
  completed: boolean;
  id: string;
  title: string;
};

export function Tasks() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  function onSaveTask() {
    if (!input.trim()) return;

    setTasks((prev) => [
      ...prev,
      { completed: false, id: crypto.randomUUID(), title: input.trim() },
    ]);

    setInput("");
  }

  function completeTask(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function removeTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      onSaveTask();
    }
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex gap-2">
        <input
          className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          type="text"
          placeholder="Adicionar nova tarefa..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button
          className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-emerald-500/40 transition hover:bg-emerald-400"
          onClick={onSaveTask}
        >
          Adicionar
        </button>
      </div>

      <ul className="flex flex-1 flex-col gap-2 overflow-auto rounded-xl border border-slate-800 bg-slate-900/60 p-3">
        {tasks.length === 0 && (
          <li className="text-xs text-slate-500">
            Nenhuma tarefa ainda. Comece adicionando uma tarefa para esse ciclo
            de foco.
          </li>
        )}

        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center gap-3 rounded-lg bg-slate-800/80 px-3 py-2 text-sm"
          >
            <button
              onClick={() => completeTask(task.id)}
              className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-bold transition ${
                task.completed
                  ? "border-emerald-400 bg-emerald-500 text-slate-950"
                  : "border-slate-500 text-transparent hover:border-emerald-400"
              }`}
            >
              ✓
            </button>

            <span
              className={`flex-1 ${
                task.completed ? "text-slate-500 line-through" : "text-slate-100"
              }`}
            >
              {task.title}
            </span>

            <button
              onClick={() => removeTask(task.id)}
              className="text-xs text-slate-500 transition hover:text-red-400"
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

