import './TimersList.css';
import Timer from '../Timer/Timer.tsx';

export type TimerView = {
  id: string;
  ms: number;
  running: boolean;
};

interface TimersListProps {
  timers: TimerView[];
  onToggle: (id: string) => void;
  onReset: (id: string) => void;
}

export default function TimersList({ timers, onToggle, onReset }: TimersListProps) {
  if (!timers.length) {
    return <div className="timers-list__empty">Нет таймеров</div>;
  }

  return (
    <div className="timersList">
      {timers.map((t) => (
        <Timer
          key={t.id}
          id={t.id}
          ms={t.ms}
          running={t.running}
          onToggle={onToggle}
          onReset={onReset}
        />
      ))}
    </div>
  );
}
