import Image from 'next/image';
import Link from 'next/link';
import ProjectLinks from './project-links';

export const displayTitle = (t) => t.replace('_', '.');

function Thumbnail({ project }) {
  if (project.image) {
    return (
      <Image src={project.image} alt="" fill sizes="(min-width: 640px) 144px, 90vw" className="object-contain bg-white" />
    );
  }
  // No picture yet: show a bit of the project itself.
  return (
    <span className="h-full flex items-center justify-center px-2 text-center whitespace-pre-line font-modernMono text-sm leading-snug bg-greypalette-600 text-blackpalette-900">
      {project.sample}
    </span>
  );
}

function ProjectsContent({ projects }) {
  return (
    <ul className="list-none mx-auto w-full max-w-3xl px-5 pt-10 pb-32 flex flex-col gap-7">
      {projects.map((project) => (
        <li
          key={project.slug}
          className="flex flex-col sm:flex-row gap-5 p-4 border-[1.5px] border-blackpalette-900 dark:border-lime rounded"
        >
          <Link
            href={`/projects/${project.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className="relative flex-none w-full h-40 sm:w-36 sm:h-36 rounded overflow-hidden no-underline"
          >
            <Thumbnail project={project} />
          </Link>
          <div className="flex-1 flex flex-col">
            <h2 className="text-2xl leading-tight">
              <Link href={`/projects/${project.slug}`}>{displayTitle(project.short_title)}</Link>
            </h2>
            <p className="mt-2 mb-4">{project.title}</p>
            <div className="mt-auto flex items-end justify-between gap-4">
              <p>
                <strong>{project.year}</strong>, {project.type}
              </p>
              <ProjectLinks project={project} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ProjectsContent;
