import Image from 'next/image';
import Link from 'next/link';
import Seo from '../../components/seo/seo';
import StaticWindow from '../../components/ui/windows/static-window';
import ProjectLinks from '../../components/page-components/projects/project-links';
import { displayTitle } from '../../components/page-components/projects/projects-content';
import { getProjects } from '../../lib/content';
import { SITE_URL, absoluteUrl } from '../../lib/site';

function ProjectPage({ project }) {
  const path = `/projects/${project.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': project.type === 'dataset' ? 'Dataset' : 'SoftwareSourceCode',
    name: project.title,
    alternateName: displayTitle(project.short_title),
    description: project.description,
    url: `${SITE_URL}${path}`,
    codeRepository: project.link || undefined,
    keywords: project.tags?.join(', '),
    dateCreated: project.year,
    creator: { '@id': `${SITE_URL}/#person` },
    image: absoluteUrl(project.image),
  };

  return (
    <>
      <Seo
        title={`${displayTitle(project.short_title)} — ${project.title}`}
        description={project.description.slice(0, 160)}
        path={path}
        image={absoluteUrl(project.image)}
        jsonLd={jsonLd}
      />
      <StaticWindow title={displayTitle(project.short_title)} closeHref="/projects">
        <nav aria-label="Breadcrumb" className="text-sm font-modernMono">
          <Link href="/projects">← All projects</Link>
        </nav>
        <h1 className="text-2xl md:text-3xl font-modernBold underline decoration-wavy dark:text-blackpalette-900 decoration-lime decoration-2">
          {project.title}
        </h1>
        <div className="relative w-full aspect-[2/1] bg-white rounded">
          <Image
            src={project.image}
            alt={project.image_caption || `Overview of ${project.title}`}
            fill
            sizes="(min-width: 1280px) 50vw, 90vw"
            className="object-contain rounded"
          />
        </div>
        <h2 className="text-xl font-modernBold">Year</h2>
        <p className="dark:text-blackpalette-900">{project.year}</p>
        <h2 className="text-xl font-modernBold">Description</h2>
        <p className="leading-relaxed dark:text-blackpalette-900">{project.description}</p>
        {project.tags && (
          <ul className="list-none flex flex-wrap gap-2" aria-label="Topics">
            {project.tags.map((t) => (
              <li key={t} className="font-modernMono text-xs bg-lime text-blackpalette-900 px-2 py-1 rounded">
                {t}
              </li>
            ))}
          </ul>
        )}
        <h2 className="text-xl font-modernBold">Links</h2>
        <ProjectLinks project={project} size="w-10 h-10" />
      </StaticWindow>
    </>
  );
}

export async function getStaticPaths() {
  const projects = await getProjects();
  return { paths: projects.map((p) => ({ params: { projectid: p.slug } })), fallback: false };
}

export async function getStaticProps({ params }) {
  const projects = await getProjects();
  return { props: { project: projects.find((p) => p.slug === params.projectid) } };
}

export default ProjectPage;
