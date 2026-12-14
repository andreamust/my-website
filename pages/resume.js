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
      {/* Phones: the same entries as a plain list. */}
      <div className="md:hidden flex flex-col gap-12 px-6 pt-8 pb-32">
        {resume.map((entry) => (
          <ResumeEntry key={`${entry.yearStart}-${entry.title}`} entry={entry} />
        ))}
      </div>
    </>
  );
}

export async function getStaticProps() {
  return { props: { resume: await getResume() } };
}

export default Resume;
