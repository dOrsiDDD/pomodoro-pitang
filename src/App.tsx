import { Tasks } from "./components/Tasks";
import { Timer } from "./components/Timer";

export default function Pomodoro() {
  return (
    <div className="flex min-h-screen w-screen items-center justify-center bg-slate-900 px-4 py-8 text-white">
      <div className="flex w-full max-w-4xl flex-col gap-10 rounded-3xl bg-slate-950/80 p-6 shadow-2xl shadow-black/60 md:p-10">
        <header className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Pomodoro
            </h1>
          </div>
        </header>

        <main className="flex flex-col gap-8 md:grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <section className="flex items-center justify-center">
            <Timer />
          </section>

          <section className="flex flex-col">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Tarefas
            </h2>
            <Tasks />
          </section>
        </main>
      </div>
    </div>
  );
}
