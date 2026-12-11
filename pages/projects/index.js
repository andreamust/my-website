import { useEffect } from 'react';
import { useRouter } from 'next/router';
import ProjectsLayout from '../../components/page-components/projects/projects-layout';
import PageTitle from '../../components/ui/layout/page-title';
import Seo from '../../components/seo/seo';
import { getProjects } from '../../lib/content';
import { slugify } from '../../lib/site';

function Projects({ projects }) {
  const router = useRouter();

  // Backwards compatibility with the old modal URLs (/projects?project=X).
  useEffect(() => {
    const legacy = router.query.project;
    if (legacy) router.replace(`/projects/${slugify(String(legacy))}`);
  }, [router]);

  return (
    <>
      <Seo
        title="Projects"
        description="Research software and datasets by Andrea Poltronieri: audio chord estimation (ChordSync, consonance-based ACE), music knowledge graphs (ChoCo, Harmory) and more."
        path="/projects"
      />
      <PageTitle title="Projects" />
      <ProjectsLayout projects={projects} />
    </>
  );
}

export async function getStaticProps() {
  return { props: { projects: await getProjects() } };
}

export default Projects;
