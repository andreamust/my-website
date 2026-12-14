import ProfileLinks from '../home/profile-links';
import { CONTACT_EMAIL } from '../../../lib/site';

function ContactsLayout() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pt-20 pb-32 flex flex-col items-center gap-8 text-center">
      <p className="text-lg">
        I&apos;m happy to talk about music information retrieval, harmony and collaborations.
      </p>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="font-modernMono text-base sm:text-3xl md:text-4xl break-all"
      >
        {CONTACT_EMAIL}
      </a>
      <ProfileLinks />
    </div>
  );
}

export default ContactsLayout;
