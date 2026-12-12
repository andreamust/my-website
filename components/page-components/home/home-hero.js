import Image from 'next/image';
import ProfileLinks from './profile-links';
import HomeBio from './home-bio';

function HomeHero() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 pt-10 sm:pt-[14vh] pb-32">
      <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
        <Image
          src="/images/AP_square.jpg"
          alt="Portrait of Andrea Poltronieri, music information retrieval researcher"
          width={136}
          height={136}
          priority
          className="flex-none rounded-full w-28 h-28 sm:w-[136px] sm:h-[136px]"
        />
        <div>
          <h1 className="text-4xl sm:text-5xl leading-none">
            Andrea{' '}
            <br />
            Poltronieri
          </h1>
          <p className="mt-4 leading-snug">
            Music information retrieval researcher{' '}
            <br />
            ML Music Data Scientist at Apple
          </p>
        </div>
      </div>
      <HomeBio />
      <ProfileLinks className="mt-8" />
    </div>
  );
}

export default HomeHero;
