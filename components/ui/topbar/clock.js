import { useEffect, useState } from 'react';

// Created lazily on the client, so it uses the visitor's time zone.
const getFormat = () => new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
});

/** Menu-bar clock (visitor's local time). */
function Clock() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const fmt = getFormat();
    const tick = () => setNow(fmt.format(new Date()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <span className="hidden sm:inline font-modernMono text-xs tabular-nums">
      {now ?? ' '.repeat(9)}
    </span>
  );
}

export default Clock;
