/** Programa pasos con plazos absolutos (performance.now) para no acumular deriva. */
export interface Scheduler {
  start(intervalMs: number, onStep: () => void): void;
  restart(): void;
  setInterval(intervalMs: number): void;
  stop(): void;
}

export function createScheduler(now: () => number = () => performance.now()): Scheduler {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let interval = 2000;
  let deadline = 0;
  let step: (() => void) | undefined;
  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(fire, Math.max(0, deadline - now()));
  };
  const fire = () => {
    step?.();
    deadline += interval;
    if (deadline < now()) deadline = now() + interval;
    schedule();
  };
  return {
    start(ms, onStep) {
      interval = ms;
      step = onStep;
      deadline = now() + ms;
      schedule();
    },
    restart() {
      if (!step) return;
      deadline = now() + interval;
      schedule();
    },
    setInterval(ms) {
      interval = ms;
      if (step) {
        deadline = now() + ms;
        schedule();
      }
    },
    stop() {
      clearTimeout(timer);
      step = undefined;
    },
  };
}
