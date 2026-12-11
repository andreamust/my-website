import { useEffect, useState } from 'react';

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Madrid',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
});

/** Menu-bar clock showing the time where I am (Barcelona). */
function Clock() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <span className="hidden sm:inline font-modernMono text-xs tabular-nums" title="Local time in Barcelona">
      <span className="text-lime">BCN</span> {now ?? ' '.repeat(9)}
    </span>
  );
}

export default Clock;
