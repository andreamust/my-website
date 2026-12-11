import { BsGithub } from 'react-icons/bs';
import { SiZenodo } from 'react-icons/si';
import { IoIosDocument } from 'react-icons/io';

const ITEMS = [
  { key: 'link', Icon: BsGithub, label: 'Source code' },
  { key: 'paper', Icon: IoIosDocument, label: 'Paper' },
  { key: 'zenodo', Icon: SiZenodo, label: 'Data on Zenodo' },
];

function ProjectLinks({ project, size = 'w-7 h-7', className = '' }) {
  return (
    <div className={`flex gap-4 items-center ${className}`}>
      {ITEMS.filter(({ key }) => project[key]).map(({ key, Icon, label }) => (
        <a
          key={key}
          href={project[key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${project.title}`}
          title={label}
          className="text-blackpalette-900 dark:text-whitepalette hover:text-cerise dark:hover:text-lime hover:scale-125 transform transition duration-300"
        >
          <Icon aria-hidden="true" className={size} />
        </a>
      ))}
    </div>
  );
}

export default ProjectLinks;
