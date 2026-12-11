import { FaGithub, FaLinkedinIn, FaOrcid } from "react-icons/fa";
import { SiGooglescholar } from "react-icons/si";
import Link from "next/link";

function HomeIcons({ className = "justify-center pt-6" }) {
  return (
    <div className={`flex flex-row items-center gap-6 ${className}`}>
      <Link href={"https://github.com/andreamust"} target="_blank" rel="me noopener noreferrer" aria-label="Link to GitHub account">
        <FaGithub aria-hidden="true" className="h-8 w-8 cursor-zoom-in drop-shadow-lg text-black dark:text-whitepalette" />
      </Link>
      <Link href={"https://orcid.org/0000-0003-3848-7574"} target="_blank" rel="me noopener noreferrer" aria-label="Link to ORCID page">
        <FaOrcid aria-hidden="true" className="h-8 w-8 cursor-zoom-in drop-shadow-lg text-black dark:text-whitepalette" />
      </Link>
      <Link href={"https://www.linkedin.com/in/andrea-poltronieri21"} target="_blank" rel="me noopener noreferrer" aria-label="Link to LinkedIn account">
        <FaLinkedinIn aria-hidden="true" className="h-8 w-8 cursor-zoom-in drop-shadow-lg text-black dark:text-whitepalette" />
      </Link>
      <Link
        href={"https://scholar.google.com/citations?user=lmjUSxUAAAAJ&hl=en"}
        target="_blank" rel="me noopener noreferrer"
        aria-label="Link to Google Scholar page"
      >
        <SiGooglescholar aria-hidden="true" className="h-8 w-8 cursor-zoom-in drop-shadow-lg text-black dark:text-whitepalette" />
      </Link>
    </div>
  );
}

export default HomeIcons;
