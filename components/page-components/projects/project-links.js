const LINKS = [
  { key: 'link', label: 'Code' },
  { key: 'paper', label: 'Paper' },
  { key: 'zenodo', label: 'Data' },
  { key: 'demo', label: 'Demo' },
];

function ProjectLinks({ project }) {
  return LINKS.filter(({ key }) => project[key]).map(({ key, label }) => (
    <a
      key={key}
      href={project[key]}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${project.short_title}`}
    >
      {label}
    </a>
  ));
}

export default ProjectLinks;
