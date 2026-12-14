import { useState } from 'react';

const BIOS = [
  "I'm a human being.",
  "I'm a researcher in music information retrieval.",
  "I'm a researcher in music information retrieval and computational musicology, currently working as an ML Music Data Scientist at Apple, in the Music Creation Apps team. I hold a PhD in Computer Science and Engineering from the University of Bologna.",
  "I'm a researcher in music information retrieval and computational musicology, currently working as an ML Music Data Scientist at Apple, in the Music Creation Apps team. I hold a PhD in Computer Science and Engineering from the University of Bologna. Before that I was a postdoctoral researcher at the Music Technology Group of Universitat Pompeu Fabra, working on foundation models for music understanding.",
  "I'm a researcher in music information retrieval and computational musicology, currently working as an ML Music Data Scientist at Apple, in the Music Creation Apps team. I hold a PhD in Computer Science and Engineering from the University of Bologna. Before that I was a postdoctoral researcher at the Music Technology Group of Universitat Pompeu Fabra, working on foundation models for music understanding that combine audio and symbolic representations. I'm also a guitarist.",
];

function HomeBio() {
  const [level, setLevel] = useState(2);
  return (
    <div className="w-full max-w-3xl huge:max-w-4xl flex flex-col items-center">
      <label className="w-56 text-sm">
        Bio length
        <input
          type="range"
          min={0}
          max={BIOS.length - 1}
          value={level}
          onChange={(e) => setLevel(Number(e.target.value))}
          className="bio-range mt-1 block w-full"
        />
      </label>
      {/* Reserved height, so that the portrait stays put when the text grows. */}
      <p className="mt-5 tall:min-h-[9rem] text-center text-lg huge:text-xl leading-relaxed" aria-live="polite">
        {BIOS[level]}
      </p>
    </div>
  );
}

export default HomeBio;
