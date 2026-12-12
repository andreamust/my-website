import Image from 'next/image';
import HomeIcons from './home-icons';
import HomeBio from './home-bio';
import Tonnetz from './tonnetz';

function HomeHero() {
  return (
    <div className="mx-auto w-full max-w-7xl min-h-full px-6 pt-10 pb-28 grid lg:grid-cols-[5fr,6fr] gap-12 lg:gap-16 items-center">
      <div>
        <div className="flex items-center gap-5">
          <Image
            src="/images/AP_square.jpg"
            alt="Portrait of Andrea Poltronieri, music information retrieval researcher"
            width={88}
            height={88}
            priority
            className="rounded-full"
          />
          <p className="leading-snug">
            Music information retrieval researcher
            <br />
            <span className="text-blackpalette-600 dark:text-greypalette-600">ML Music Data Scientist at Apple</span>
          </p>
        </div>
        <h1 className="mt-8 mb-6 text-5xl sm:text-6xl xl:text-7xl leading-none tracking-tight">
          Andrea Poltronieri
        </h1>
        <HomeIcons className="mb-10" />
        <HomeBio />
      </div>
      <Tonnetz />
    </div>
  );
}

export default HomeHero;
