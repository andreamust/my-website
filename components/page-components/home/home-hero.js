import Image from 'next/image';
import ProfileLinks from './profile-links';
import HomeBio from './home-bio';
import SketchCircle from '../../ui/sketch-circle';

function HomeHero() {
  return (
    <div className="min-h-full flex flex-col items-center justify-center gap-8 tall:gap-10 huge:gap-14 px-6 pt-10 md:pt-6 pb-24">
      <div className="flex flex-col md:flex-row short:flex-row items-center gap-10 md:gap-16 lg:gap-20">
        <div className="relative flex-none">
          <Image
            src="/images/AP_square.jpg"
            alt="Portrait of Andrea Poltronieri, music information retrieval researcher"
            width={272}
            height={272}
            priority
            className="rounded-full w-44 h-44 md:w-56 md:h-56 tall:w-[17rem] tall:h-[17rem] huge:w-[22rem] huge:h-[22rem] short:w-36 short:h-36"
          />
          <SketchCircle width={300} height={300} stroke={6} className="-inset-[7%] h-[114%] w-[114%]" />
        </div>
        <div className="flex flex-col items-center text-center">
          <h1 className="text-[3.4rem] md:text-7xl tall:text-8xl huge:text-9xl short:text-5xl leading-[0.86] md:leading-[0.86] tall:leading-[0.86] huge:leading-[0.86] short:leading-[0.86] tracking-tight">
            Andrea{' '}
            <br />
            Poltronieri
          </h1>
          <p className="relative mt-7 tall:mt-8 short:mt-5 font-modernMono text-2xl tall:text-3xl text-cerise dark:text-cerise-light">
            MIR Researcher
            <SketchCircle className="-inset-x-6 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+3rem)]" />
          </p>
          <p className="mt-5 short:mt-4 text-lg huge:text-xl">ML Music Data Scientist at Apple</p>
          <ProfileLinks className="mt-5 short:mt-3 justify-center" />
        </div>
      </div>
      <HomeBio />
    </div>
  );
}

export default HomeHero;
