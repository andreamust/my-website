import { useState } from 'react';
import SketchCircle from '../../ui/sketch-circle';
import CopyButton from '../publications/copy-button';
import ProfileLinks from '../home/profile-links';
import { getContactEmail } from '../../../lib/site';

function Option({ title, children }) {
  return (
    <div className="flex flex-col items-center gap-8">
      <h3 className="relative font-modernMono font-normal text-xl">
        {title}
        <SketchCircle className="-inset-x-5 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+2.5rem)]" />
      </h3>
      <div className="min-h-[4rem] flex flex-col items-center gap-2">{children}</div>
    </div>
  );
}

function ContactsLayout() {
  // Filled in on click only, so the address is not in the page for scrapers.
  const [email, setEmail] = useState('');

  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-14 md:gap-24 short:gap-10 px-6 pt-10 pb-28 text-center">
      <h2 className="text-5xl md:text-6xl tall:text-7xl leading-none md:leading-none tall:leading-none tracking-tight">
        Let&apos;s get in touch!
      </h2>
      {/* Equal columns, so nothing moves when the address appears. */}
      <div className="grid md:grid-cols-[20rem,20rem] gap-10 md:gap-16">
        <Option title="Just email me">
          {email ? (
            <>
              <a
                ref={(link) => link?.focus()}
                href={`mailto:${email}`}
                className="font-modernMono text-base sm:text-xl"
              >
                {email}
              </a>
              <CopyButton text={email} label="Copy" />
            </>
          ) : (
            <button
              type="button"
              onClick={() => setEmail(getContactEmail())}
              className="font-modernMono text-xl underline underline-offset-4 decoration-1 text-cerise dark:text-cerise-light"
            >
              Show address
            </button>
          )}
        </Option>
        <Option title="Or find me on">
          <ProfileLinks />
        </Option>
      </div>
    </div>
  );
}

export default ContactsLayout;
