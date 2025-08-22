import { useCallback, useEffect, useMemo, useState } from 'react';
import './App.css';

import TimersList from '../TimersList/TimersList.tsx';
import AddTimerButton from '../AddTimerButton/AddTimerButton.tsx';
import RemoveTimerButton from '../RemoveTimerButton/RemoveTimerButton.tsx';

type TimerState = {
  id: string;
  running: boolean;
  start: number | null;
  elapsed: number;
};

type TimerView = { id: string; ms: number; running: boolean };

const TICK_MS = 100;

function uid(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? (crypto.randomUUID() as string)
    : Math.random().toString(36).slice(2);
}

function nowMono(): number {
  return typeof performance !== 'undefined' ? performance.now() : Date.now();
}

export default function App() {
  const [timers, setTimers] = useState<TimerState[]>([
    { id: uid(), running: false, start: null, elapsed: 0 },
  ]);

  const [now, setNow] = useState<number>(() => nowMono());

  useEffect(() => {
    let cancelled = false;
    let expected = nowMono() + TICK_MS;
    let t = 0;

    const step = () => {
      if (cancelled) return;
      const current = nowMono();
      setNow(current);
      expected += TICK_MS;
      const delay = Math.max(0, expected - current);
      t = window.setTimeout(step, delay);
    };

    t = window.setTimeout(step, TICK_MS);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, []);

  const addTimer = useCallback(() => {
    setTimers((prev) => [...prev, { id: uid(), running: false, start: null, elapsed: 0 }]);
  }, []);

  const removeLast = useCallback(() => {
    setTimers((prev) => (prev.length ? prev.slice(0, -1) : prev));
  }, []);

  const toggle = useCallback((id: string) => {
    const at = nowMono();
    setTimers((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        if (!t.running) {
          return { ...t, running: true, start: at };
        }
        const elapsed = t.elapsed + (t.start !== null ? at - t.start : 0);
        return { ...t, running: false, start: null, elapsed };
      }),
    );
  }, []);

  const reset = useCallback((id: string) => {
    setTimers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, running: false, start: null, elapsed: 0 } : t)),
    );
  }, []);

  const viewTimers: TimerView[] = useMemo(
    () =>
      timers.map((t) => ({
        id: t.id,
        running: t.running,
        ms: t.elapsed + (t.running && t.start !== null ? now - t.start : 0),
      })),
    [timers, now],
  );

  return (
    <div className="app">
      <div className="toolbar">
        <AddTimerButton onAdd={addTimer} />
        <RemoveTimerButton onRemove={removeLast} disabled={timers.length === 0} />
      </div>

      <TimersList timers={viewTimers} onToggle={toggle} onReset={reset} />
    </div>
  );
}
