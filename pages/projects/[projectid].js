import Image from 'next/image';
import Link from 'next/link';
import DocumentWindow from '../../components/ui/windows/document-window';
import Seo from '../../components/seo/seo';
import ProjectLinks from '../../components/page-components/projects/project-links';
import { displayTitle } from '../../components/page-components/projects/projects-content';
import { getProjects } from '../../lib/content';
import { SITE_URL, absoluteUrl } from '../../lib/site';

function ProjectPage({ project }) {
  const path = `/projects/${project.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['dataset', 'benchmark'].includes(project.type) ? 'Dataset' : 'SoftwareSourceCode',
    name: project.title,
    alternateName: displayTitle(project.short_title),
    description: project.description,
    url: `${SITE_URL}${path}`,
    [project.link ? 'codeRepository' : 'sameAs']: project.link || project.zenodo,
    keywords: project.tags?.join(', '),
    dateCreated: project.year,
    creator: { '@id': `${SITE_URL}/#person` },
    image: project.image ? absoluteUrl(project.image) : undefined,
  };

  return (
    <>
      <Seo
        title={`${displayTitle(project.short_title)}: ${project.title}`}
        description={project.description.slice(0, 160)}
        path={path}
        image={project.image ? absoluteUrl(project.image) : undefined}
        jsonLd={jsonLd}
      />
      <DocumentWindow title={displayTitle(project.short_title)} closeHref="/projects">
        <Link href="/projects">All projects</Link>
        <h1 className="mt-6 text-3xl leading-tight">{displayTitle(project.short_title)}</h1>
        <p className="mt-1 text-lg">{project.title}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
          <p>
            <strong>{project.year}</strong>, {project.type}
          </p>
          <ProjectLinks project={project} />
        </div>
        <p className="mt-6 leading-relaxed">{project.description}</p>
        {project.image && (
          <Image
            src={project.image}
            alt={project.image_caption || `Overview of ${project.title}`}
            width={1440}
            height={720}
            sizes="(min-width: 768px) 720px, 90vw"
            loading="eager"
            className="mt-8 w-full h-auto max-h-96 object-contain bg-white"
          />
        )}
        {project.tags && <p className="mt-8 text-sm">Topics: {project.tags.join(', ')}</p>}
      </DocumentWindow>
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
