import { useState } from 'react';
import CopyButton from '../publications/copy-button';
import ProfileLinks from '../home/profile-links';
import { getContactEmail } from '../../../lib/site';

function ContactsLayout() {
  // Filled in on click only, so the address is not in the page for scrapers.
  const [email, setEmail] = useState('');

  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-9 px-6 pt-8 pb-28 text-center">
      <p className="max-w-xl text-xl md:text-2xl leading-relaxed md:leading-relaxed">
        I&apos;m happy to talk about music information retrieval, harmony and collaborations.
      </p>
      <div className="min-h-[4.5rem] flex flex-col items-center justify-center gap-2">
        {email ? (
          <>
            <a
              ref={(link) => link?.focus()}
              href={`mailto:${email}`}
              className="font-modernMono text-base sm:text-2xl md:text-3xl"
            >
              {email}
            </a>
            <CopyButton text={email} label="Copy" />
          </>
        ) : (
          <button
            type="button"
            onClick={() => setEmail(getContactEmail())}
            className="rounded-lg px-6 py-3 text-lg font-bold bg-lime text-blackpalette-900 hover:bg-blackpalette-900 hover:text-lime dark:hover:bg-whitepalette dark:hover:text-blackpalette-900"
          >
            Show my email
          </button>
        )}
      </div>
      <ProfileLinks />
    </div>
  );
}

export default ContactsLayout;
