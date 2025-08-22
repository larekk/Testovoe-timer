import './RemoveTimerButton.css';

interface Props {
  onRemove: () => void;
  disabled?: boolean;
}

export default function RemoveTimerButton({ onRemove, disabled }: Props) {
  return (
    <button
      type="button"
      className="btn-remove"
      onClick={onRemove}
      disabled={disabled}
      aria-label="Remove last timer"
    >
      Remove
    </button>
  );
}
