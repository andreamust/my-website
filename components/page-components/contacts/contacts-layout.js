import { useState } from 'react';
import CopyButton from '../publications/copy-button';
import ProfileLinks from '../home/profile-links';
import { CONTACT_EMAIL } from '../../../lib/site';

const row = 'flex items-baseline gap-3 px-5 py-3 border-b border-black/10 dark:border-white/10';
const field =
  'w-full bg-transparent text-base text-blackpalette-900 dark:text-whitepalette placeholder:text-blackpalette-900/60 dark:placeholder:text-whitepalette/60 focus:outline-none';

/** A new message, as in Mail. Sending hands it over to the visitor's own mail app. */
function ContactsLayout() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const query = Object.entries({ subject, body: message })
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');
  const mailto = `mailto:${CONTACT_EMAIL}${query && `?${query}`}`;

  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-8 px-4 pt-8 pb-28">
      <section
        aria-label="New message"
        className="window-open w-full max-w-2xl rounded-xl overflow-hidden bg-whitepalette dark:bg-ink border border-black/10 dark:border-black/50 shadow-2xl"
      >
        <h2 className="h-9 flex items-center justify-center bg-blackpalette-600 dark:bg-blackpalette-900 text-whitepalette font-normal text-sm">
          New message
        </h2>
        <div className={`${row} flex-wrap justify-between`}>
          <p className="min-w-0 text-sm sm:text-base">
            To:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="break-all">
              {CONTACT_EMAIL}
            </a>
          </p>
          <CopyButton text={CONTACT_EMAIL} label="Copy" />
        </div>
        <label className={row}>
          Subject:
          <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} className={field} />
        </label>
        <textarea
          aria-label="Message"
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="I'm happy to talk about music information retrieval, harmony and collaborations."
          className={`${field} block resize-none px-5 py-4 leading-relaxed`}
        />
        <div className="flex justify-end px-5 pb-5">
          <a
            href={mailto}
            className="no-underline rounded-md px-5 py-2 bg-lime text-blackpalette-900 dark:text-blackpalette-900 font-bold hover:bg-blackpalette-900 hover:text-lime dark:hover:bg-whitepalette"
          >
            Open in your mail app
          </a>
        </div>
      </section>
      <ProfileLinks />
    </div>
  );
}

export default ContactsLayout;
