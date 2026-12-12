import Image from 'next/image';
import HomeIcons from './home-icons';
import HomeBio from './home-bio';

function HomeHero() {
  return (
    <div className="mx-auto w-full max-w-6xl min-h-full px-6 pt-10 lg:pt-6 pb-28 grid lg:grid-cols-[6fr,5fr] gap-8 lg:gap-20 items-center content-start lg:content-center">
      <Image
        src="/images/AP_square.jpg"
        alt="Portrait of Andrea Poltronieri, music information retrieval researcher"
        width={1000}
        height={1000}
        sizes="(min-width: 1024px) 460px, 176px"
        priority
        className="w-44 lg:w-full lg:max-w-[460px] h-auto rounded-lg lg:order-last lg:justify-self-end"
      />
      <div>
        <h1 className="text-5xl sm:text-6xl xl:text-7xl leading-none tracking-tight">
          Andrea Poltronieri
        </h1>
        <p className="mt-6 text-lg leading-snug">
          Music information retrieval researcher
          <br />
          <span className="text-blackpalette-600 dark:text-greypalette-600">ML Music Data Scientist at Apple</span>
        </p>
        <HomeIcons className="mt-6 mb-10" />
        <HomeBio />
      </div>
    </div>
  );
}

export default HomeHero;
