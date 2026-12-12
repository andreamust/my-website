import Seo from '../components/seo/seo';
import ContactsLayout from '../components/page-components/contacts/contacts-layout';
import PageTitle from '../components/ui/layout/page-title';

function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        description="Get in touch with Andrea Poltronieri, music information retrieval researcher and ML Music Data Scientist at Apple."
        path="/contact"
      />
      <PageTitle title="Get in touch">
        I&apos;m happy to talk about music information retrieval, harmony and collaborations.
      </PageTitle>
      <ContactsLayout />
    </>
  );
}

export default Contact;
