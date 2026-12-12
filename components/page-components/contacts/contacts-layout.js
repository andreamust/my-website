import HomeIcons from '../home/home-icons';
import { CONTACT_EMAIL } from '../../../lib/site';

function ContactsLayout() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 pt-8 pb-32 flex flex-col gap-10">
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="self-start text-xl sm:text-3xl md:text-4xl tracking-tight break-all"
      >
        {CONTACT_EMAIL}
      </a>
      <HomeIcons />
    </div>
  );
}

export default ContactsLayout;
