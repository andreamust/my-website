import Image from 'next/image';
import Link from 'next/link';
import HomeIcons from './home-icons';
import WindowFrame from '../../ui/windows/window-frame';

const TOPICS = ['Music Information Retrieval', 'Chord estimation', 'Music foundation models', 'Knowledge graphs'];

function HomeHero({ children, latest }) {
  return (
    <div className="flex flex-col items-center w-full min-h-full px-4 pt-8 md:pt-14 pb-36 gap-6">
      <WindowFrame title="~/andrea/about.md" className="max-w-4xl">
        <div className="grid md:grid-cols-[auto,1fr] gap-8 md:gap-12 items-center p-6 md:p-10">
          <div className="justify-self-center relative h-48 w-48 md:h-56 md:w-56 -rotate-2 rounded-3xl overflow-hidden ring-4 ring-lime shadow-xl">
            <Image
              src="/images/AP_square.jpg"
              alt="Portrait of Andrea Poltronieri, music information retrieval researcher"
              fill
              sizes="224px"
              priority
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-blackpalette-900/20 dark:border-white/20 px-3 py-1 font-modernMono text-xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-lime opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              Postdoc @ Music Technology Group, UPF · Barcelona
            </p>
            <h1 className="font-modernBold text-5xl md:text-7xl leading-[0.95] tracking-tight">
              Andrea Poltronieri
            </h1>
            <h2 className="text-2xl md:text-3xl circle-sketch-highlight font-modernMono text-cerise">
              MIR Researcher
            </h2>
            <ul className="list-none flex flex-wrap justify-center md:justify-start gap-2 pt-1" aria-label="Research topics">
              {TOPICS.map((t) => (
                <li key={t} className="text-xs font-modernMono px-2 py-1 rounded-md bg-blackpalette-900 text-lime dark:bg-lime dark:text-blackpalette-900">
                  {t}
                </li>
              ))}
            </ul>
            <HomeIcons className="justify-center md:justify-start pt-2" />
          </div>
        </div>
        <div className="border-t border-blackpalette-900/10 dark:border-white/10 px-6 md:px-10 py-6 flex flex-col items-center">
          {children}
        </div>
      </WindowFrame>

      <div className="grid md:grid-cols-[2fr,1fr] gap-6 w-full max-w-4xl">
        <WindowFrame title="~/papers --latest" bodyClassName="p-5">
          <ol className="list-none flex flex-col divide-y divide-blackpalette-900/10 dark:divide-white/10">
            {latest.map((p) => (
              <li key={p.id} className="py-3 first:pt-0 last:pb-0">
                <Link href={`/publications/${p.id}`} className="no-underline hover:font-normal group">
                  <span className="block font-modernBold text-blackpalette-900 dark:text-whitepalette group-hover:text-cerise transition-colors">
                    {p.title}
                  </span>
                  <span className="block font-modernMono text-xs text-blackpalette-600 dark:text-greypalette-600">
                    {p.year} · {p.venue}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <Link href="/publications" className="inline-block mt-4 font-modernMono text-sm">
            all publications →
          </Link>
        </WindowFrame>
        <WindowFrame title="~/quick-actions" bodyClassName="p-5 flex flex-col gap-3">
          <a
            href="/cv/CV-Andrea_Poltronieri.pdf"
            className="no-underline hover:font-normal rounded-lg bg-lime text-blackpalette-900 font-modernBold px-4 py-3 hover:-translate-y-0.5 transition-transform"
          >
            ↓ Download CV
          </a>
          <a
            href="mailto:andrea.poltronieri@upf.edu"
            className="no-underline hover:font-normal rounded-lg bg-cerise text-whitepalette font-modernBold px-4 py-3 hover:-translate-y-0.5 transition-transform"
          >
            ✉ Email me
          </a>
          <p className="font-modernMono text-xs pt-1">
            tip: open the <span className="text-cerise">&gt;_</span> terminal in the dock and type <kbd>help</kbd>
          </p>
        </WindowFrame>
      </div>
    </div>
  );
}

export default HomeHero;
