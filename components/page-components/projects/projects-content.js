import Image from 'next/image';
import Link from 'next/link';
import ProjectLinks from './project-links';

export const displayTitle = (t) => t.replace('_', '.');

function Cover({ project, eager }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt=""
        fill
        sizes="(min-width: 768px) 480px, 92vw"
        loading={eager ? 'eager' : 'lazy'}
        className="object-contain bg-white p-3"
      />
    );
  }
  // No picture: show a bit of what the project works with, as in the terminal.
  return (
    <span className="h-full flex items-center justify-center px-5 whitespace-pre font-modernMono text-base leading-relaxed bg-blackpalette-900 text-lime">
      {project.sample}
    </span>
  );
}

function ProjectsContent({ projects }) {
  return (
    <ul className="list-none mx-auto w-full max-w-5xl px-5 pt-10 pb-32 grid md:grid-cols-2 gap-7">
      {projects.map((project, i) => (
        <li
          key={project.slug}
          className="relative flex flex-col overflow-hidden rounded-lg border-[1.5px] border-blackpalette-900 dark:border-lime transition-shadow hover:ring-4 hover:ring-lime focus-within:ring-4 focus-within:ring-lime"
        >
          <div className="relative h-52 border-b-[1.5px] border-blackpalette-900 dark:border-lime">
            <Cover project={project} eager={i < 4} />
          </div>
          <div className="flex-1 flex flex-col p-5">
            <h2 className="text-2xl leading-tight">
              {/* The link covers the whole card; the icons below sit above it. */}
              <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                {displayTitle(project.short_title)}
              </Link>
            </h2>
            <p className="mt-2 mb-5">{project.title}</p>
            <div className="mt-auto flex items-center justify-between gap-4 min-h-[2rem]">
              <p>
                <strong>{project.year}</strong>, {project.type}
              </p>
              <div className="relative z-10">
                <ProjectLinks project={project} />
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ProjectsContent;
