import { BlurText } from './reactbits/BlurText';
import { useState } from 'react';
import type { FormEvent } from 'react';

export function Reminder() {
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const value = contact.trim();
    const ok = /.+@.+\..+/.test(value) || value.replace(/\D/g, '').length >= 7;
    setMessage({
      error: !ok,
      text: ok
        ? 'Thank you. This is a preview, so no reminder has been set yet and nothing was sent or saved. When reminders launch, this is where you will confirm your number or email.'
        : 'Enter a phone number or an email address so we know where the reminder would go.',
    });
  }

  return (
    <section id="notified">
      <div className="sec-head"><BlurText text={"Get notified\nbefore market day"} /></div>
      <div className="remind-grid">
        <p className="remind-copy">
          <strong>This is a preview.</strong> Reminders are not live yet, so nothing you enter here is sent or saved.
          When reminders launch, the plan is simple: one message before market day, on the phone or email you give, and nothing else.
        </p>
        <form noValidate onSubmit={onSubmit}>
          <label htmlFor="contact">Phone number or email</label>
          <div className="field-row">
            <input
              id="contact"
              name="contact"
              type="text"
              autoComplete="email"
              placeholder="0803 000 0000 or you@example.com"
              value={contact}
              onChange={(event) => setContact(event.target.value)}
            />
            <button type="submit">Request a reminder</button>
          </div>
          <p className="consent">By continuing you agree to receive one reminder before each market day. You can stop at any time. No spam, no sharing your contact.</p>
          <p
            className={message ? `form-msg show${message.error ? ' err' : ''}` : 'form-msg'}
            role="status"
          >
            {message?.text}
          </p>
        </form>
      </div>
    </section>
  );
}
