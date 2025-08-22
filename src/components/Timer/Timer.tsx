import { memo } from 'react';
import './Timer.css';

export interface TimerProps {
  id: string;
  ms: number;
  running: boolean;
  onToggle: (id: string) => void;
  onReset: (id: string) => void;
}

function format(ms: number): string {
  const total = Math.max(0, Math.floor(ms));
  const minutes = Math.floor(total / 60000);
  const seconds = Math.floor((total % 60000) / 1000);
  const milliseconds = total % 1000;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(
    milliseconds,
  ).padStart(3, '0')}`;
}

function Timer({ id, ms, running, onToggle, onReset }: TimerProps) {
  return (
    <div className="timer-card" role="group" aria-label={`Timer ${id}`}>
      <div className="timer-time" aria-live={running ? 'polite' : 'off'} aria-atomic>
        {format(ms)}
      </div>

      <div className="timer-row">
        <button type="button" className="timer-btn" onClick={() => onToggle(id)}>
          Start / Pause
        </button>
        <button type="button" className="timer-btn" onClick={() => onReset(id)} disabled={ms === 0}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default memo(Timer);
