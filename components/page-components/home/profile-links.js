const PROFILES = [
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=lmjUSxUAAAAJ&hl=en' },
  { label: 'GitHub', href: 'https://github.com/andreamust' },
  { label: 'ORCID', href: 'https://orcid.org/0000-0003-3848-7574' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andrea-poltronieri21' },
];

function ProfileLinks({ className = '' }) {
  return (
    <ul className={`list-none flex flex-wrap gap-x-5 gap-y-2 ${className}`} aria-label="Profiles">
      {PROFILES.map(({ label, href }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="me noopener noreferrer">
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default ProfileLinks;
