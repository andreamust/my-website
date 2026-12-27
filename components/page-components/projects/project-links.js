import { BsGithub } from 'react-icons/bs';
import { SiZenodo } from 'react-icons/si';
import { IoIosDocument, IoMdPlayCircle } from 'react-icons/io';

const LINKS = [
  { key: 'zenodo', label: 'Data', Icon: SiZenodo, size: 'h-8 w-8' },
  { key: 'demo', label: 'Demo', Icon: IoMdPlayCircle, size: 'h-6 w-6' },
  { key: 'link', label: 'Code', Icon: BsGithub, size: 'h-6 w-6' },
  { key: 'paper', label: 'Paper', Icon: IoIosDocument, size: 'h-6 w-6' },
];

function ProjectLinks({ project }) {
  return (
    <div className="flex items-center gap-4">
      {LINKS.filter(({ key }) => project[key]).map(({ key, label, Icon, size }) => (
        <a
          key={key}
          href={project[key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${project.short_title}`}
          title={label}
          className="hover:text-blackpalette-900 dark:hover:text-lime"
        >
          <Icon aria-hidden="true" className={size} />
        </a>
      ))}
    </div>
  );
}

export default ProjectLinks;
