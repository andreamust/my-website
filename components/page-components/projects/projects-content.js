import Link from 'next/link';
import ProjectLinks from './project-links';

export const displayTitle = (t) => t.replace('_', '.');

function ProjectsContent({ projects }) {
  return (
    <ul className="list-none mx-auto w-full max-w-3xl px-6 pb-32 flex flex-col gap-9">
      {projects.map((project) => (
        <li key={project.slug}>
          <h2 className="text-xl">
            <Link
              href={`/projects/${project.slug}`}
              className="no-underline hover:underline text-blackpalette-900 dark:text-whitepalette"
            >
              {displayTitle(project.short_title)}
            </Link>
          </h2>
          <p className="mt-1">{project.description}</p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            <span>
              {project.type}, {project.year}
            </span>
            <ProjectLinks project={project} />
          </p>
        </li>
      ))}
    </ul>
  );
}

export default ProjectsContent;
