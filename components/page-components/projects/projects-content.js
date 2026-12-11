import Link from 'next/link';
import Image from 'next/image';
import ProjectLinks from './project-links';

export const displayTitle = (t) => t.replace('_', '.');

function ProjectsContent({ projects }) {
  return (
    <ul className="list-none flex flex-col items-center gap-8 mt-5 sm:mt-10 w-11/12 max-w-2xl">
      {projects.map((project) => (
        <li
          key={project.slug}
          className="w-full rounded-xl overflow-hidden border border-blackpalette-900/10 dark:border-white/10 bg-whitepalette/70 dark:bg-blackpalette-900/50 backdrop-blur-md hover:border-cerise hover:-translate-y-0.5 hover:shadow-lg transition"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4">
            <Link href={`/projects/${project.slug}`} className="w-full sm:w-36 h-36 flex-shrink-0 relative" tabIndex={-1} aria-hidden="true">
              <Image
                className="object-cover rounded-lg bg-white"
                src={project.image}
                alt=""
                fill
                sizes="(min-width: 640px) 144px, 90vw"
              />
            </Link>
            <div className="flex flex-col flex-grow sm:ml-5 gap-4">
              <div className="flex flex-col md:flex-row md:justify-between gap-1">
                <h2 className="text-2xl font-bold">
                  <Link href={`/projects/${project.slug}`}>{displayTitle(project.short_title)}</Link>
                </h2>
                <p className="text-sm md:text-right md:max-w-[60%]">{project.title}</p>
              </div>
              <div className="flex flex-row justify-between items-end">
                <div>
                  <p className="text-lg font-bold">{project.year}</p>
                  <p className="text-md font-bold underline decoration-lime decoration-wavy">{project.type}</p>
                </div>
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
