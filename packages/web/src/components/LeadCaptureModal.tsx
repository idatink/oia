'use client';

import { useEffect } from 'react';
import { IcLock } from '@/components/OiaIcons';
import InviteGate from '@/components/InviteGate';

interface LeadCaptureModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Invite-only gate. Oia is currently invite only, so every "Talk to Oia" CTA on every
 * page opens this: enter a referral code, or request an invite.
 */
export default function LeadCaptureModal({ open, onClose }: LeadCaptureModalProps) {
  // Close on Escape, and lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="oia-invite-title"
    >
      {/* Scrim */}
      <div
        className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
        onClick={onClose}
      />

      {/* Modal card */}
      <div
        className="relative w-full sm:max-w-md bg-surface/90 backdrop-blur-xl border border-white/50 rounded-t-card3 sm:rounded-card2 px-6 pt-7 pb-8 sm:p-8 mx-0 sm:mx-6 animate-[sheetUp_0.28s_cubic-bezier(0.22,1,0.36,1)]"
        style={{ boxShadow: 'var(--elev-float), inset 0 1px 0 rgba(255,255,255,0.6)' }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>

        <div className="sm:hidden mx-auto mb-5 h-1 w-10 rounded-full bg-outline-variant" />

        <div className="flex items-center gap-2 mb-4">
          <span className="shrink-0 w-8 h-8 rounded-lg bg-primary/8 flex items-center justify-center text-primary">
            <IcLock size={16} />
          </span>
          <span className="font-body font-semibold text-[11px] uppercase tracking-[0.15em] text-primary bg-primary/8 border border-primary/25 rounded-full px-3 py-1.5">
            Invite only
          </span>
        </div>

        <h2 id="oia-invite-title" className="font-display text-[26px] leading-tight text-on-surface pr-8">
          Oia is currently invite only
        </h2>
        <p className="mt-2 mb-6 font-body text-[15px] text-on-surface-variant leading-relaxed">
          If you have a referral code, enter it below. If not, request an invite and we&apos;ll be in touch.
        </p>

        <InviteGate />
      </div>
    </div>
  );
}
