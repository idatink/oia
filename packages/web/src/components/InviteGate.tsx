'use client';

import { useState, type FormEvent } from 'react';

// Oia's WhatsApp number. Prefer the env var; fall back to the known number.
const WA_NUMBER = (process.env.NEXT_PUBLIC_WA_NUMBER || '447752991023').replace(/[^0-9]/g, '');

const waLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

/**
 * Invite-only gate. Oia is currently invite only, so every "Talk to Oia" CTA and the
 * Research Club modal end here: enter a referral code, or ask for an invite.
 *
 * The site is static (GitHub Pages), so codes are not checked in the browser. A code is
 * passed to Oia on WhatsApp, where the team verifies it before the conversation starts.
 */
export default function InviteGate() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const submitCode = (e: FormEvent) => {
    e.preventDefault();
    const clean = code.trim().toUpperCase();
    if (clean.length < 4) {
      setError('Please enter the referral code from your invite.');
      return;
    }
    setError('');
    window.open(waLink(`Hi Oia, I have an invite. My referral code is ${clean}.`), '_blank', 'noopener');
  };

  const requestInvite = () => {
    window.open(waLink("Hi Oia, I'd like to request an invite."), '_blank', 'noopener');
  };

  return (
    <div>
      <form onSubmit={submitCode} noValidate>
        <label htmlFor="oia-referral-code" className="block font-body font-semibold text-[13px] text-on-surface mb-2">
          Have a referral code?
        </label>
        <div className="flex gap-2">
          <input
            id="oia-referral-code"
            type="text"
            inputMode="text"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder="Enter your code"
            value={code}
            onChange={(e) => { setCode(e.target.value); if (error) setError(''); }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'oia-referral-error' : undefined}
            className="flex-1 min-w-0 font-body text-[15px] tracking-wide px-4 py-3 rounded-card border border-outline-variant/60 bg-surface-container-lowest focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="lift-cta shrink-0 bg-primary text-on-primary font-body font-semibold text-[14px] px-5 py-3 rounded-card"
          >
            Continue
          </button>
        </div>
        {error && (
          <p id="oia-referral-error" className="mt-2 font-body text-[12.5px] text-error">{error}</p>
        )}
      </form>

      <div className="my-5 flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-outline-variant/60" />
        <span className="font-body text-[11px] uppercase tracking-[0.15em] text-on-surface-variant">or</span>
        <span className="h-px flex-1 bg-outline-variant/60" />
      </div>

      <button
        type="button"
        onClick={requestInvite}
        className="w-full font-body font-semibold text-[14px] text-primary border border-primary/40 hover:border-primary hover:bg-primary/5 px-5 py-3.5 rounded-card transition-colors"
      >
        Request an invite
      </button>

      <p className="mt-3 font-body text-[11.5px] text-on-surface-variant text-center">
        Both open a private chat with Oia on WhatsApp. By continuing you agree to our Privacy Policy and Terms.
      </p>
    </div>
  );
}
