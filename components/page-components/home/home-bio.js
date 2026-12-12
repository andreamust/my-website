import { useState } from 'react';

const BIOS = [
  "I'm a human being.",
  "I'm a researcher in music information retrieval.",
  "I'm a researcher in music information retrieval and computational musicology, currently working as an ML Music Data Scientist at Apple. I hold a PhD in Computer Science and Engineering from the University of Bologna.",
  "I'm a researcher in music information retrieval and computational musicology, currently working as an ML Music Data Scientist at Apple. I hold a PhD in Computer Science and Engineering from the University of Bologna. Before that I was a postdoctoral researcher at the Music Technology Group of Universitat Pompeu Fabra, working on foundation models for music understanding.",
  "I'm a researcher in music information retrieval and computational musicology, currently working as an ML Music Data Scientist at Apple. I hold a PhD in Computer Science and Engineering from the University of Bologna. Before that I was a postdoctoral researcher at the Music Technology Group of Universitat Pompeu Fabra, working on foundation models for music understanding that combine audio and symbolic representations. I'm also a guitarist.",
];

function HomeBio() {
  const [level, setLevel] = useState(2);
  return (
    <div>
      <label className="flex items-center gap-4 text-sm text-blackpalette-600 dark:text-greypalette-600">
        Bio length
        <input
          type="range"
          min={0}
          max={BIOS.length - 1}
          value={level}
          onChange={(e) => setLevel(Number(e.target.value))}
          className="bio-range w-40"
        />
      </label>
      {/* Tall enough for the longest bio, so the page never jumps. */}
      <p className="mt-4 min-h-[15rem] sm:min-h-[11.5rem] lg:min-h-[13.5rem] xl:min-h-[12rem] max-w-prose text-lg leading-relaxed" aria-live="polite">
        {BIOS[level]}
      </p>
    </div>
  );
}

export default HomeBio;
