import './AddTimerButton.css';

interface Props {
  onAdd: () => void;
  disabled?: boolean;
}

export default function AddTimerButton({ onAdd, disabled }: Props) {
  return (
    <button
      type="button"
      className="btn-add"
      onClick={onAdd}
      disabled={disabled}
      aria-label="Add timer"
    >
      Add timer
    </button>
  );
}
