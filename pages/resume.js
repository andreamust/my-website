import Seo from '../components/seo/seo';
import ResumeNetwork from '../components/page-components/resume/resume-network';
import ResumeEntry from '../components/page-components/resume/resume-entry';
import { getResume } from "../lib/content";
import PageTitle, { titleAction } from "../components/ui/layout/page-title";

function Resume(props) {
  const { resume } = props;
  return (
    <>
      <Seo
        title="Resume"
        description="Resume of Andrea Poltronieri: ML Music Data Scientist at Apple, music information retrieval researcher, PhD in Computer Science and Engineering (University of Bologna), previously postdoc at the Music Technology Group (UPF)."
        path="/resume"
      />
      <PageTitle title="Resume">
        <a href="/cv/CV-Andrea_Poltronieri.pdf" download className={titleAction}>
          Download PDF
        </a>
      </PageTitle>
      <ResumeNetwork resume={resume} />
      {/* Phones: the same entries along a vertical line. */}
      <ol className="md:hidden short:block mx-auto max-w-3xl list-none px-6 pt-8 pb-32">
        {resume.map((entry) => (
          <li
            key={`${entry.yearStart}-${entry.title}`}
            className="relative pl-7 pb-12 last:pb-0 border-l-2 border-greypalette-600 dark:border-greypalette-600/40"
          >
            <span aria-hidden="true" className="absolute -left-[9px] top-0.5 h-4 w-4 rounded-full bg-lime border-2 border-blackpalette-900" />
            <ResumeEntry entry={entry} />
          </li>
        ))}
      </ol>
    </>
  );
}

export async function getStaticProps() {
  return { props: { resume: await getResume() } };
}

export default Resume;
