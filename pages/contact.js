import Seo from '../components/seo/seo';
import ContactsLayout from '../components/page-components/contacts/contacts-layout';
import PageTitle from '../components/ui/layout/page-title';

function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        description="Get in touch with Andrea Poltronieri, music information retrieval researcher at the Music Technology Group, Universitat Pompeu Fabra (Barcelona)."
        path="/contact"
      />
      <div className="flex flex-col h-full">
        <PageTitle title={'Contact'} />
        <ContactsLayout />
      </div>
    </>
  );
}

export default Contact;
