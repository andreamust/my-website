import { Fragment } from 'react';
import { useState } from 'react';
import bios from './home-bio-content';

function HomeBio() {
  const [rangeval, setRangeval] = useState(2);
  return (
    <Fragment>
      <div className="relative w-full max-w-sm flex items-center gap-3 font-modernMono text-xs">
        <label htmlFor="customRange1" className="whitespace-nowrap">
          bio length
        </label>
        <input
          type="range"
          className="form-range appearance-none w-full h-4 bg-transparent focus:outline-none focus:ring-0 focus:shadow-none bg-blackpalette-900 rounded-lg p-2"
          id="customRange1"
          style={{
            color: '#0C0E07',
            border: 'none',
            height: '10px',
            borderRadius: '10px',
            background: '#B5F514',
            boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
            accentColor: '#0C0E07',
          }}
          min={0}
          max={4}
          defaultValue={2}
          onChange={(event) => setRangeval(event.target.value)}
        />
      </div>
      <div className="justify-center pt-5 w-full min-h-[6rem]">
        <div className="text-center text-lg">{bios[rangeval]}</div>
      </div>
    </Fragment>
  );
}

export default HomeBio;
