import ProfileLinks from '../home/profile-links';
import { CONTACT_EMAIL } from '../../../lib/site';

function ContactsLayout() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pb-32 flex flex-col gap-6">
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="self-start text-lg break-all"
      >
        {CONTACT_EMAIL}
      </a>
      <ProfileLinks />
    </div>
  );
}

export default ContactsLayout;
