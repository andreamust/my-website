import Seo from '../components/seo/seo';
import ResumeLayout from "../components/page-components/resume/resume-layout";
import ResumeLayoutMobile from "../components/page-components/resume/resume-layout-mobile";
import { getResume } from "../lib/content";
import PageTitle from "../components/ui/layout/page-title";
import useMobile from "../components/utils/mobile";

function Resume(props) {
  let isMobile = useMobile();

  const { resume } = props;
  return (
    <>
      <Seo
        title="Resume"
        description="Resume of Andrea Poltronieri: postdoc at the Music Technology Group (UPF), PhD in Computer Science and Engineering (University of Bologna), research visits and teaching in music information retrieval."
        path="/resume"
      />
      <div className="flex flex-col h-full overflow-hidden">
        <PageTitle title={"Resume"} />
        {isMobile ? (
          <ResumeLayoutMobile resume={resume} />
        ) : (
          <ResumeLayout resume={resume} />
        )}
      </div>
    </>
  );
}

export async function getStaticProps() {
  return { props: { resume: await getResume() } };
}

export default Resume;
