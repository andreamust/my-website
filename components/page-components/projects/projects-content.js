import Link from 'next/link';
import Image from 'next/image';
import ProjectLinks from './project-links';

export const displayTitle = (t) => t.replace('_', '.');

function ProjectsContent({ projects }) {
  return (
    <ul className="list-none border-t border-blackpalette-900/10 dark:border-white/10">
      {projects.map((project) => (
        <li
          key={project.slug}
          className="border-b border-blackpalette-900/10 dark:border-white/10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 py-6">
            <Link href={`/projects/${project.slug}`} className="w-full sm:w-36 h-36 flex-shrink-0 relative" tabIndex={-1} aria-hidden="true">
              <Image
                className="object-contain rounded-lg bg-white p-2"
                src={project.image}
                alt=""
                fill
                sizes="(min-width: 640px) 144px, 90vw"
              />
            </Link>
            <div className="flex flex-col flex-grow sm:ml-5 gap-4">
              <div className="flex flex-col md:flex-row md:justify-between gap-1">
                <h2 className="text-2xl font-bold">
                  <Link href={`/projects/${project.slug}`} className="no-underline text-blackpalette-900 dark:text-whitepalette hover:text-cerise dark:hover:text-lime transition-colors">{displayTitle(project.short_title)}</Link>
                </h2>
                <p className="text-sm md:text-right md:max-w-[60%]">{project.title}</p>
              </div>
              <div className="flex flex-row justify-between items-end">
                <div>
                                    <p className="text-sm text-blackpalette-600 dark:text-greypalette-600">{project.year}, {project.type}</p>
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
