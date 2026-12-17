"use client";
import Image from "next/image";
import { startTransition, useActionState, useId, useState, type FormEvent } from "react";
import { submitApplication, submitEnquiry, subscribe, type FormState } from "@/app/actions";
import { packages, serviceLabels, site } from "@/content/site";

// Submit via onSubmit (not form action) so React doesn't clear the fields when we return an error.
export function useSubmit(fn: (s: FormState, fd: FormData) => Promise<FormState>) {
  const [state, action, pending] = useActionState(fn, null);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  };
  return { state, pending, onSubmit };
}

export function Status({ state, light = false }: { state: FormState; light?: boolean }) {
  if (!state) return null;
  const color = light ? "text-white" : state.ok ? "text-green-700" : "text-red-700";
  return (
    <p role="status" className={`text-sm ${color}`}>
      {state.message}
    </p>
  );
}

// Hidden from people; bots fill it and get silently dropped.
const Honeypot = () => (
  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
);

function Field({ label, children, className = "" }: { label: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm font-semibold text-ink ${className}`}>
      <span>{label}</span>
      {children}
    </label>
  );
}

// Checkbox or radio drawn as a pill
function Chip({ children, ...input }: React.ComponentProps<"input">) {
  return (
    <label className="relative cursor-pointer">
      <input {...input} className="peer sr-only" />
      <span className="inline-flex min-h-11 items-center rounded-full border border-[#8d92a3] px-3.5 text-sm text-ink transition peer-not-checked:hover:border-brand peer-not-checked:hover:bg-[#f3f8fe] peer-not-checked:hover:text-brand peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
        {children}
      </span>
    </label>
  );
}

function Done({ state }: { state: FormState }) {
  return (
    <div role="status" className="rounded-lg bg-tint p-6 text-ink">
      <p className="text-lg font-semibold">Message sent</p>
      <p className="mt-1 text-sm">{state?.message}</p>
    </div>
  );
}

const allServices = packages.flatMap((p) => p.services);

// Contact page form: services are pill-shaped checkboxes, so several can be picked.
export function EnquiryForm() {
  const { state, pending, onSubmit } = useSubmit(submitEnquiry);
  if (state?.ok) return <Done state={state} />;
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-7">
      <Honeypot />
      <input type="hidden" name="type" value="general" />
      <Field label="Your full name">
        <input name="name" required maxLength={100} placeholder="Full name" className="field font-normal" autoComplete="name" />
      </Field>
      <Field label="Your email address">
        <input name="email" type="email" maxLength={200} placeholder="Email" className="field font-normal" autoComplete="email" />
      </Field>
      <Field label="Phone number">
        <input name="phone" type="tel" maxLength={30} placeholder="Phone number" className="field font-normal" autoComplete="tel" />
      </Field>
      <fieldset>
        <legend className="mb-3.5 text-sm font-semibold text-ink">Choose the services you need</legend>
        <div className="flex flex-wrap gap-2.5">
          {[...allServices, ""].map((s) => (
            <Chip key={s || "other"} type="checkbox" name="service" value={s || "other"}>{s ? serviceLabels[s] : "Other"}</Chip>
          ))}
        </div>
      </fieldset>
      <Field label="Preferred meeting date (optional)" className="max-w-xs">
        <input name="preferred_date" type="date" className="field font-normal" />
      </Field>
      <Field label="Message">
        <textarea name="message" rows={3} maxLength={3000} placeholder="Tell us a little about your business" className="field resize-y font-normal" />
      </Field>
      <div className="flex flex-wrap items-center gap-4">
        <button className="btn px-12" disabled={pending}>{pending ? "Sending…" : "Send message"}</button>
        <Status state={state} />
      </div>
      <p className="text-xs text-muted">Add an email or a phone number so we can reply.</p>
    </form>
  );
}

// Short call-back form used on industry and service pages.
export function CallbackForm({ service = "" }: { service?: string }) {
  const { state, pending, onSubmit } = useSubmit(submitEnquiry);
  if (state?.ok) return <Done state={state} />;
  return (
    <form onSubmit={onSubmit} className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <Honeypot />
      <input type="hidden" name="type" value="callback" />
      <input type="hidden" name="service" value={service} />
      <Field label="Full name *">
        <input name="name" required maxLength={100} className="field font-normal" autoComplete="name" />
      </Field>
      <Field label="Phone *">
        <input name="phone" type="tel" required maxLength={30} className="field font-normal" autoComplete="tel" />
      </Field>
      <Field label="Email" className="sm:col-span-2">
        <input name="email" type="email" maxLength={200} className="field font-normal" autoComplete="email" />
      </Field>
      <Field label="How can we help?" className="sm:col-span-2">
        <input name="message" maxLength={3000} className="field font-normal" />
      </Field>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="btn mt-3 px-12" disabled={pending}>{pending ? "Sending…" : "Let's Talk"}</button>
        <Status state={state} />
      </div>
    </form>
  );
}

const ERRORS: Record<string, string> = {
  name: "Please enter your name.",
  phone: "Please enter your phone number.",
  email: "Please enter your email address.",
};

// Pop-up forms show errors under the field instead of the browser's own bubbles.
function usePopupForm() {
  const { state, pending, onSubmit } = useSubmit(submitEnquiry);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const form = {
    noValidate: true,
    onChange: (e: FormEvent<HTMLFormElement>) => {
      const { name } = e.target as HTMLInputElement;
      setErrors((old) => ({ ...old, [name]: "" }));
    },
    onSubmit: (e: FormEvent<HTMLFormElement>) => {
      const bad = Array.from(e.currentTarget.elements).filter(
        (el): el is HTMLInputElement => el instanceof HTMLInputElement && !el.validity.valid,
      );
      if (!bad.length) return onSubmit(e);
      e.preventDefault();
      setErrors(Object.fromEntries(bad.map((el) => [el.name, el.validity.valueMissing ? ERRORS[el.name] : `That ${el.type} doesn't look right.`])));
      bad[0].focus();
    },
  };
  return { state, pending, errors, form };
}

const optional = <span className="font-normal text-muted">(optional)</span>;

function PopupField({ label, error, className, ...input }: React.ComponentProps<"input"> & { label: React.ReactNode; error?: string }) {
  const id = useId();
  return (
    <div className={className}>
      <Field label={label}>
        <input
          {...input}
          aria-invalid={!!error}
          aria-describedby={error ? id : undefined}
          className="field font-normal aria-invalid:border-red-700 aria-invalid:shadow-[inset_0_-1px_0_var(--color-red-700)]"
        />
      </Field>
      {error && (
        <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-red-700">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5v.01" strokeLinecap="round" /></svg>
          {error}
        </p>
      )}
    </div>
  );
}

const tel = `tel:${site.phone.replace(/\s/g, "")}`;
const contactRow = "flex min-h-11 items-center gap-3 text-[15px] text-ink hover:text-brand";
const contactIcon = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true };

const PhoneLinks = () => (
  <>
    <a href={tel} className={contactRow}>
      <svg {...contactIcon}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" /></svg>
      {site.phone}
    </a>
    <a href={`https://wa.me/${tel.replace("tel:+", "")}`} target="_blank" rel="noopener noreferrer" className={contactRow}>
      <svg {...contactIcon}><path d="M3 21l1.6-4.8A9 9 0 1 1 12 21a9 9 0 0 1-4.3-1.1z" /></svg>
      WhatsApp us
    </a>
  </>
);

// Light-blue side panel (desktop only) next to the form
function PopupLayout({ image, aside, children }: { image: string; aside: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex">
      <aside className="hidden w-[340px] shrink-0 flex-col bg-tint px-8 pt-10 pb-7 md:flex">
        <Image src={image} alt="" width={240} height={157} className="mx-auto mb-6" />
        {aside}
      </aside>
      <div className="min-w-0 flex-1 px-5 pt-7 pb-6 md:p-10">
        {children}
        <p className="mt-3.5 text-center text-sm text-muted md:hidden">
          Rather talk now? <a href={tel} className="text-brand-dark underline">{site.phone}</a>
        </p>
      </div>
    </div>
  );
}

function PopupHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <>
      <p className="mb-1.5 pr-12 text-[13px] font-semibold tracking-[0.08em] text-brand-dark uppercase">{eyebrow}</p>
      <h2 className="pr-10 text-3xl">{title}</h2>
      <p className="mt-2 mb-6 text-[15px] leading-relaxed">{children}</p>
    </>
  );
}

function PopupSubmit({ state, pending, children }: { state: FormState; pending: boolean; children: React.ReactNode }) {
  return (
    <>
      <button className="btn mt-7 w-full" disabled={pending}>{pending ? "Sending…" : children}</button>
      {state && <div className="mt-3 text-center"><Status state={state} /></div>}
    </>
  );
}

// data-done lets the dialog shrink around the confirmation
function PopupDone({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div role="status" data-done className="px-6 pt-14 pb-10 text-center md:px-12 md:pb-12">
      <span className="pop inline-grid size-18 place-items-center rounded-full bg-tint text-brand">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </span>
      <h2 className="mt-5 mb-2 text-3xl">{title}</h2>
      <p className="mx-auto max-w-sm leading-relaxed">{children}</p>
      <button type="button" autoFocus onClick={onClose} className="btn-outline mt-7">Close</button>
      <p className="mt-5 text-sm text-muted">Need us sooner? <a href={tel} className="text-brand-dark underline">{site.phone}</a></p>
    </div>
  );
}

const bookingSteps = [
  "We call you within one working day to confirm a time.",
  "You talk to a chartered accountant for 30 minutes.",
  "You decide what to do next. No obligation.",
];

export function BookingForm({ onClose }: { onClose: () => void }) {
  const { state, pending, errors, form } = usePopupForm();
  if (state?.ok)
    return <PopupDone title="Request received" onClose={onClose}>Thank you. We will call you within one working day to confirm your appointment.</PopupDone>;
  return (
    <PopupLayout
      image="/illustrations/booking.svg"
      aside={
        <>
          <h3 className="mb-3.5 text-lg">What happens next</h3>
          <ol className="mb-6 space-y-3.5 text-[15px] leading-snug text-ink">
            {bookingSteps.map((text, n) => (
              <li key={text} className="flex gap-3">
                <span aria-hidden className="grid size-6.5 shrink-0 place-items-center rounded-full bg-brand text-[13px] font-semibold text-white">{n + 1}</span>
                <span className="pt-0.5">{text}</span>
              </li>
            ))}
          </ol>
          <div className="mt-auto border-t border-[#9cc2f2] pt-4">
            <p className="mb-1 text-sm">Rather talk now?</p>
            <PhoneLinks />
          </div>
        </>
      }
    >
      <form {...form}>
        <Honeypot />
        <input type="hidden" name="type" value="appointment" />
        <PopupHeading eyebrow="Free 30-minute call" title="Book a free appointment">Tell us how to reach you and when it suits you.</PopupHeading>
        <div className="grid grid-cols-2 gap-5">
          <PopupField label="Full name" name="name" required maxLength={100} autoComplete="name" error={errors.name} className="col-span-2 md:col-span-1" />
          <PopupField label="Phone number" name="phone" type="tel" required maxLength={30} autoComplete="tel" error={errors.phone} className="col-span-2 md:col-span-1" />
          <PopupField label={<>Email {optional}</>} name="email" type="email" maxLength={200} autoComplete="email" error={errors.email} className="col-span-2" />
          <Field label="Service" className="min-w-0">
            <select name="service" className="field h-10 font-normal">
              <option value="">Not sure yet</option>
              {allServices.map((s) => <option key={s} value={s}>{serviceLabels[s]}</option>)}
            </select>
          </Field>
          <PopupField label={<>Date {optional}</>} name="preferred_date" type="date" error={errors.preferred_date} className="min-w-0" />
          <fieldset className="col-span-2">
            <legend className="mb-2 text-sm font-semibold text-ink">Best time to call</legend>
            <div className="flex flex-wrap gap-2">
              {["Morning", "Afternoon", "Evening"].map((t) => (
                <Chip key={t} type="radio" name="best_time" value={t} defaultChecked={t === "Morning"}>{t}</Chip>
              ))}
            </div>
          </fieldset>
        </div>
        <PopupSubmit state={state} pending={pending}>Request my free call</PopupSubmit>
      </form>
    </PopupLayout>
  );
}

// Asks only for the one contact detail the chosen reply method needs.
export function ConnectForm({ onClose }: { onClose: () => void }) {
  const { state, pending, errors, form } = usePopupForm();
  const [way, setWay] = useState("Call");
  if (state?.ok)
    return <PopupDone title="Message sent" onClose={onClose}>Thank you. We will get back to you within one working day.</PopupDone>;
  return (
    <PopupLayout
      image="/illustrations/connect.svg"
      aside={
        <>
          <h3 className="mb-2 text-lg">Or reach us directly</h3>
          <PhoneLinks />
          <a href={`mailto:${site.email}`} className={contactRow}>
            <svg {...contactIcon}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
            {site.email}
          </a>
          <p className="mt-auto pt-5 text-sm">{site.address}</p>
        </>
      }
    >
      <form {...form}>
        <Honeypot />
        <input type="hidden" name="type" value="general" />
        <PopupHeading eyebrow="Let's talk. Let's grow." title="Let's connect">Send us a question or ask for a call-back. We reply within one working day.</PopupHeading>
        <div className="space-y-5">
          <PopupField label="Full name" name="name" required maxLength={100} autoComplete="name" error={errors.name} />
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-ink">How should we reply?</legend>
            <div className="flex flex-wrap gap-2">
              {["Call", "WhatsApp", "Email"].map((w) => (
                <Chip key={w} type="radio" name="reply_by" value={w} checked={way === w} onChange={() => setWay(w)}>{w}</Chip>
              ))}
            </div>
          </fieldset>
          {way === "Email" ? (
            <PopupField key="email" label="Email address" name="email" type="email" required maxLength={200} autoComplete="email" error={errors.email} />
          ) : (
            <PopupField key="phone" label={way === "Call" ? "Phone number" : "WhatsApp number"} name="phone" type="tel" required maxLength={30} autoComplete="tel" error={errors.phone} />
          )}
          <Field label={<>How can we help? {optional}</>}>
            <textarea name="message" rows={3} maxLength={3000} placeholder="Tell us a little about your business" className="field resize-y font-normal" />
          </Field>
        </div>
        <PopupSubmit state={state} pending={pending}>Send message</PopupSubmit>
      </form>
    </PopupLayout>
  );
}

export function NewsletterForm() {
  const { state, pending, onSubmit } = useSubmit(subscribe);
  if (state?.ok) return <Status state={state} light />;
  return (
    <form onSubmit={onSubmit} className="flex flex-wrap items-end gap-3">
      <Honeypot />
      <label className="flex flex-col gap-2 text-sm">
        Join now and stay informed
        <input name="email" type="email" required placeholder="Email address" className="h-12 w-64 bg-white px-3.5 text-[15px] text-ink placeholder:text-muted focus:outline-2 focus:outline-white" autoComplete="email" />
      </label>
      <button className="h-12 bg-ink px-9 text-[15px] font-medium text-white transition hover:bg-navy disabled:opacity-60" disabled={pending}>
        {pending ? "Joining…" : "Subscribe"}
      </button>
      <div className="w-full"><Status state={state} light /></div>
    </form>
  );
}

export function ApplicationForm({ position = "" }: { position?: string }) {
  const { state, pending, onSubmit } = useSubmit(submitApplication);
  if (state?.ok) return <Done state={state} />;
  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <Honeypot />
      <input type="hidden" name="position" value={position} />
      <Field label="Name">
        <input name="name" required maxLength={100} className="field font-normal" autoComplete="name" />
      </Field>
      <Field label="Email">
        <input name="email" type="email" required maxLength={200} className="field font-normal" autoComplete="email" />
      </Field>
      <Field label="Phone">
        <input name="phone" type="tel" maxLength={30} className="field font-normal" autoComplete="tel" />
      </Field>
      <Field label="CV (PDF, max 5 MB)">
        <input name="cv" type="file" accept="application/pdf" required className="field font-normal file:mr-3 file:rounded file:border-0 file:bg-tint file:px-3 file:py-1 file:text-ink" />
      </Field>
      <Field label="Anything you'd like us to know" className="sm:col-span-2">
        <textarea name="message" rows={3} maxLength={3000} className="field resize-y font-normal" />
      </Field>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="btn px-12" disabled={pending}>{pending ? "Uploading…" : "Apply"}</button>
        <Status state={state} />
      </div>
    </form>
  );
}
