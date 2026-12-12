import { FaGithub, FaLinkedinIn, FaOrcid } from 'react-icons/fa';
import { SiGooglescholar } from 'react-icons/si';

const PROFILES = [
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=lmjUSxUAAAAJ&hl=en', Icon: SiGooglescholar },
  { label: 'GitHub', href: 'https://github.com/andreamust', Icon: FaGithub },
  { label: 'ORCID', href: 'https://orcid.org/0000-0003-3848-7574', Icon: FaOrcid },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andrea-poltronieri21', Icon: FaLinkedinIn },
];

function HomeIcons({ className = '' }) {
  return (
    <ul className={`list-none flex flex-wrap gap-x-6 gap-y-3 ${className}`} aria-label="Profiles">
      {PROFILES.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm no-underline text-blackpalette-900 dark:text-whitepalette hover:text-cerise dark:hover:text-lime transition-colors"
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default HomeIcons;
