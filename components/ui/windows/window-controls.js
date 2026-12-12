const base =
  'h-3.5 w-3.5 rounded-full flex items-center justify-center text-[11px] leading-none text-transparent group-hover:text-black/60 focus-visible:text-black/60';

/** Close and resize buttons. The symbols appear on hover, as in macOS. */
function WindowControls({ onClose, onResize }) {
  return (
    <div className="group flex gap-2">
      <button type="button" aria-label="Close window" onClick={onClose} className={`${base} bg-[#FF5F57]`}>
        ×
      </button>
      <button type="button" aria-label="Resize window" onClick={onResize} className={`${base} bg-[#28C840]`}>
        +
      </button>
    </div>
  );
}

export default WindowControls;
