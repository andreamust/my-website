import { FaGithub, FaLinkedinIn, FaOrcid } from 'react-icons/fa';
import { SiGooglescholar } from 'react-icons/si';

const PROFILES = [
  { label: 'GitHub', href: 'https://github.com/andreamust', Icon: FaGithub },
  { label: 'ORCID', href: 'https://orcid.org/0000-0003-3848-7574', Icon: FaOrcid },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andrea-poltronieri21', Icon: FaLinkedinIn },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=lmjUSxUAAAAJ&hl=en', Icon: SiGooglescholar },
];

function ProfileLinks({ className = '' }) {
  return (
    <ul className={`list-none flex gap-6 ${className}`} aria-label="Profiles">
      {PROFILES.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label={label}
            title={label}
            className="block text-blackpalette-900 dark:text-whitepalette hover:text-cerise dark:hover:text-lime"
          >
            <Icon aria-hidden="true" className="h-7 w-7" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default ProfileLinks;
