import { BlurText } from './reactbits/BlurText';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { RiNotification3Line } from '@remixicon/react';
import {
  countdownParts,
  countdownText,
  formatLong,
  formatShort,
  pad,
  parseMarketDateParam,
  visitPath,
} from '../lib/marketDays';
import type { MarketDay } from '../lib/marketDays';

interface ReminderProps {
  /** Next market day, for the invalid-date way back. */
  next: MarketDay;
  /** Upcoming market days offered as date switches. */
  days: MarketDay[];
  today: number;
  nowMs: number;
}

/**
 * Dynamic page: /visit/:date, one page per market day. The date in the URL
 * scopes the countdown and the reminder preview to that market day.
 */
export function Reminder({ next, days, today, nowMs }: ReminderProps) {
  const { date } = useParams();
  const day = parseMarketDateParam(date);
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);

  if (!day) {
    return (
      <section id="notified">
        <div className="sec-head"><BlurText text={"Not a\nmarket day"} /></div>
        <p className="remind-copy">
          The market does not hold on that date. It returns every eight days and skips Sundays,
          so the date keeps moving.
        </p>
        <p className="visit-wayback">
          <Link className="u-link" to={visitPath(next)}>
            Get notified for {formatShort(next.display)}
            <RiNotification3Line className="ri" size="1.1em" aria-hidden />
          </Link>
        </p>
      </section>
    );
  }

  const cd = countdownParts(day, nowMs);
  const isToday = day.display === today;
  const others = days.filter((c) => c.display !== day.display);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const value = contact.trim();
    const ok = /.+@.+\..+/.test(value) || value.replace(/\D/g, '').length >= 7;
    setMessage({
      error: !ok,
      text: ok
        ? `Thank you. This is a preview, so no reminder has been set for ${formatLong(day!.display)} yet and nothing was sent or saved. When reminders launch, this is where you will confirm your number or email.`
        : 'Enter a phone number or an email address so we know where the reminder would go.',
    });
  }

  return (
    <section id="notified">
      <div className="sec-head"><BlurText text={"Get notified\nbefore market day"} /></div>

      <div className="visit-head">
        <p className="visit-date">{formatLong(day.display)}</p>
        <p
          className="countdown-numbers visit-countdown"
          role="timer"
          aria-label={countdownText(day, isToday, nowMs)}
        >
          <span>{pad(cd.d)}</span><span className="cd-sep">:</span>
          <span>{pad(cd.h)}</span><span className="cd-sep">:</span>
          <span>{pad(cd.m)}</span><span className="cd-sep">:</span>
          <span>{pad(cd.s)}</span>
        </p>
        {day.shifted && (
          <p className="visit-note">
            Shifted from Sunday {formatShort(day.underlying).split(' ').slice(1).join(' ')}
          </p>
        )}
      </div>

      <div className="remind-grid">
        <p className="remind-copy">
          <strong>This is a preview.</strong> Reminders are not live yet, so nothing you enter here is sent or saved.
          When reminders launch, the plan is simple: one message before {formatLong(day.display)}, on the phone or email you give, and nothing else.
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
          <p className="consent">By continuing you agree to receive one reminder before {formatShort(day.display)}. You can stop at any time. No spam, no sharing your contact.</p>
          <p
            className={message ? `form-msg show${message.error ? ' err' : ''}` : 'form-msg'}
            role="status"
          >
            {message?.text}
          </p>
        </form>
      </div>

      <div className="visit-switch">
        <p className="visit-switch-label">Other market days</p>
        <nav aria-label="Other market days">
          {others.map((c) => (
            <Link key={c.display} to={visitPath(c)}>
              {formatShort(c.display)}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
