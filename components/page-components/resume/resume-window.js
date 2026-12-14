import { IoChevronBack, IoChevronForward } from 'react-icons/io5';
import ResumeEntry from './resume-entry';

/** Where a role sits between the first entry of the resume and today. */
function TimeBar({ entry, from, to }) {
  const at = (year) => ((year - from) / (to - from)) * 100;
  const end = entry.yearEnd === 'present' ? to : Math.max(entry.yearEnd, entry.yearStart + 0.6);
  return (
    <div className="mt-5" aria-hidden="true">
      <div className="relative h-3 rounded-full overflow-hidden bg-greypalette-600 dark:bg-blackpalette-600">
        <div
          className="absolute inset-y-0 rounded-full bg-lime transition-all duration-300"
          style={{ left: `${at(entry.yearStart)}%`, width: `${at(end) - at(entry.yearStart)}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between text-sm">
        <span>{from}</span>
        <span>Today</span>
      </div>
    </div>
  );
}

const arrow = 'h-6 w-7 flex items-center justify-center rounded hover:bg-white/20 disabled:opacity-35 disabled:hover:bg-transparent';

/** The selected roles, one at a time. */
function ResumeWindow({ entries, position, onMove, title, from, to }) {
  const entry = entries[position];
  return (
    <section
      aria-label="Selected role"
      className="flex flex-col rounded-xl overflow-hidden bg-whitepalette dark:bg-ink border border-black/10 dark:border-black/50 shadow-2xl self-start w-full lg:sticky lg:top-24 lg:max-h-[calc(clamp(26rem,100vh_-_21rem,42rem)_+_2.75rem)]"
    >
      <div className="flex-none h-9 px-2 grid grid-cols-[5rem,1fr,5rem] items-center bg-blackpalette-600 dark:bg-blackpalette-900 text-whitepalette text-sm">
        <div className="flex">
          <button type="button" aria-label="Previous role" disabled={position === 0} onClick={() => onMove(position - 1)} className={arrow}>
            <IoChevronBack aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next role"
            disabled={position === entries.length - 1}
            onClick={() => onMove(position + 1)}
            className={arrow}
          >
            <IoChevronForward aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
        <span className="text-center truncate">{title}</span>
        <span className="pr-2 text-right tabular-nums">
          {position + 1} of {entries.length}
        </span>
      </div>
      {/* The key sends the text back to the top when the role changes. */}
      <div key={entry.title} aria-live="polite" className="flex-1 min-h-0 overflow-y-auto p-6 xl:p-8">
        <ResumeEntry entry={entry}>
          <TimeBar entry={entry} from={from} to={to} />
        </ResumeEntry>
      </div>
    </section>
  );
}

export default ResumeWindow;
