import Image from 'next/image';
import ProfileLinks from './profile-links';
import HomeBio from './home-bio';

function HomeHero() {
  return (
    <div className="min-h-full flex flex-col items-center justify-center gap-10 px-6 pt-8 pb-28">
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-14">
        <Image
          src="/images/AP_square.jpg"
          alt="Portrait of Andrea Poltronieri, music information retrieval researcher"
          width={208}
          height={208}
          priority
          className="rounded-full shadow-lg w-40 h-40 md:w-52 md:h-52"
        />
        <div className="flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-6xl leading-[0.9] md:leading-[0.9]">
            Andrea{' '}
            <br />
            Poltronieri
          </h1>
          <p className="circle-sketch-highlight mt-6 font-modernMono text-2xl text-cerise dark:text-cerise-light">MIR Researcher</p>
          <p className="mt-5">ML Music Data Scientist at Apple</p>
          <ProfileLinks className="mt-6 justify-center" />
        </div>
      </div>
      <HomeBio />
    </div>
  );
}

export default HomeHero;
