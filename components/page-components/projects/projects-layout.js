import ProjectsContent from './projects-content';

function ProjectsLayout({ projects }) {
  return (
    <div className="flex flex-col items-center pt-20 pb-32">
      <ProjectsContent projects={projects} />
    </div>
  );
}

export default ProjectsLayout;
