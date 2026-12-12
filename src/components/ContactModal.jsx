import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { X, Send, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { Tape, Stamp } from './scrap';
import { ARTIST } from '../data/about';

const INITIAL_FORM = {
  name: '',
  email: '',
  type: 'Custom Origami Request',
  message: '',
};

export const ContactModal = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState(INITIAL_FORM);

  if (!isOpen) return null;

  const mailtoHref = `mailto:${ARTIST.socials.email}?subject=${encodeURIComponent(
    `[Portfolio] ${formData.type} — from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  const handleClose = () => {
    if (submitted) {
      setSubmitted(false);
      setFormData(INITIAL_FORM);
    }
    setError('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${ARTIST.socials.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.type,
          message: formData.message,
          _subject: `[Portfolio] ${formData.type} — from ${formData.name}`,
          _replyto: formData.email,
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || (data.success !== true && data.success !== 'true')) {
        throw new Error(data.message || 'Could not send directly right now.');
      }

      setSubmitted(true);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#ff5a1f', '#ffe85c', '#2f6bff', '#3ae88a'],
      });
    } catch (err) {
      setError(err.message || 'Could not send directly right now.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div
        className="bg-paper rounded-2xl border-2 border-ink max-w-lg w-full p-6 pt-8 sm:p-8 sm:pt-9 shadow-2xl relative dotgrid"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
          <Tape rotate={-1} stripe tone="pink">GET IN TOUCH</Tape>
        </div>

        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-cream border border-ink/20 text-ink hover:text-redpen hover:border-redpen transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6">
              <span className="font-mono text-xs text-pen font-bold tracking-wider uppercase">
                Say Hello
              </span>
              <h3 className="font-display font-extrabold text-2xl text-ink mt-1">
                Contact Garv Bansal
              </h3>
              <p className="font-sans text-xs text-pencil mt-1">
                Have a question, want a custom origami fold, or just want to say hi? Send me a message below or email{' '}
                <a
                  href={`mailto:${ARTIST.socials.email}`}
                  className="font-mono text-pen underline underline-offset-2 hover:text-marker"
                >
                  {ARTIST.socials.email}
                </a>.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-sans">
              <div>
                <label className="block font-mono text-xs font-semibold text-ink uppercase mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full px-4 py-2.5 rounded-xl bg-cream border border-ink/20 text-sm text-ink focus:outline-none focus:border-pen"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-semibold text-ink uppercase mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@email.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-cream border border-ink/20 text-sm text-ink focus:outline-none focus:border-pen"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-semibold text-ink uppercase mb-1">
                  Subject
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-cream border border-ink/20 font-mono text-xs text-ink focus:outline-none focus:border-pen"
                >
                  <option>Custom Origami Request</option>
                  <option>Exhibition or Event Inquiry</option>
                  <option>Origami Workshop</option>
                  <option>Just Saying Hi</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs font-semibold text-ink uppercase mb-1">
                  Your Message
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about what you have in mind..."
                  className="w-full px-4 py-2.5 rounded-xl bg-cream border border-ink/20 text-sm text-ink focus:outline-none focus:border-pen resize-none"
                />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-redpen/10 border border-redpen/30 text-xs font-sans text-ink flex flex-wrap items-center justify-between gap-2">
                  <span>{error}</span>
                  <a
                    href={mailtoHref}
                    className="font-mono font-bold text-pen underline underline-offset-2 flex items-center gap-1"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open Email App instead →</span>
                  </a>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-3">
                <span className="font-mono text-[0.7rem] text-pencil">
                  Sent directly to {ARTIST.socials.email}
                </span>
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-sticker bg-highlight text-ink font-mono text-xs uppercase font-bold flex items-center gap-1.5 disabled:opacity-60"
                >
                  <span>{sending ? 'Sending...' : 'Send Message'}</span>
                  {sending ? (
                    <Loader2 className="w-3.5 h-3.5 text-marker animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5 text-marker" />
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 rounded-full bg-mint/30 border border-mint text-mint flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-7 h-7 text-ink" />
            </div>

            <Stamp rotate={-3} color="var(--pen)">MESSAGE SENT</Stamp>

            <h3 className="font-display font-black text-2xl text-ink mt-3">
              Thanks, {formData.name}!
            </h3>
            <p className="font-sans text-xs text-pencil max-w-sm mx-auto mt-2 leading-relaxed">
              Your note has been sent to Garv&apos;s inbox ({ARTIST.socials.email}).
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleClose}
                className="btn-sticker bg-ink text-paper font-mono text-xs uppercase font-bold"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
