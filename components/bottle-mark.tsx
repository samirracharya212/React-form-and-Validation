/** The bottle from the ePerfuma logo, drawn in the current text colour. */
export function BottleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="450 92 364 344" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M548 105H652Q660 105 660 113V153Q660 161 652 161H548Q540 161 540 153V113Q540 105 548 105Z" />
        <path d="M562 162V184H638V162" />
        <path d="M500 420C477 420 462 402 462 379V255C462 220 487 197 522 197H678C713 197 738 220 738 255" />
        <path d="M738 318V379C738 402 723 420 700 420" />
        <path
          d="M488 386C548 422 585 400 626 345C669 287 716 257 802 253C737 276 695 310 656 356C606 415 553 451 503 424"
          fill="currentColor"
          stroke="none"
        />
      </g>
    </svg>
  );
}
