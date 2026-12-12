import ProjectsContent from './projects-content';

function ProjectsLayout({ projects }) {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 pt-4 pb-32">
      <ProjectsContent projects={projects} />
    </div>
  );
}

export default ProjectsLayout;
