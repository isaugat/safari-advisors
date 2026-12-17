"use client";
import { useRef, useState } from "react";
import { BookingForm, ConnectForm } from "./Forms";

// Native <dialog>: Esc, focus trapping and the backdrop come from the browser.
function Popup({ id, label, Form }: { id: string; label: string; Form: (p: { onClose: () => void }) => React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [formKey, setFormKey] = useState(0);
  const close = () => ref.current?.close();

  return (
    <dialog
      id={id}
      ref={ref}
      aria-label={label}
      onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
      // After a sent request start fresh next time; an unfinished form keeps what was typed.
      onClose={() => { if (!ref.current?.querySelector("form")) setFormKey((k) => k + 1); }}
      className="m-auto max-h-[calc(100dvh-32px)] w-[920px] max-w-[calc(100vw-64px)] rounded-[14px] bg-white text-left text-body shadow-[0_30px_80px_rgba(15,22,58,0.4)] has-[[data-done]]:w-[520px] max-md:mb-0 max-md:w-full max-md:max-w-none max-md:rounded-b-none max-md:has-[[data-done]]:w-full"
    >
      <div className="relative">
        <button type="button" aria-label="Close" onClick={close} className="absolute top-3.5 right-3.5 z-10 grid size-11 place-items-center rounded-full text-ink transition hover:bg-[#eef2f8]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <Form key={formKey} onClose={close} />
      </div>
    </dialog>
  );
}

// Mounted once in the site layout; any PopupButton on the page can open them.
export default function Popups() {
  return (
    <>
      <Popup id="popup-book" label="Book a free appointment" Form={BookingForm} />
      <Popup id="popup-connect" label="Let's connect" Form={ConnectForm} />
    </>
  );
}

export function PopupButton({ popup, service, className, children }: { popup: "book" | "connect"; service?: string; className: string; children: React.ReactNode }) {
  const open = () => {
    const dialog = document.getElementById(`popup-${popup}`) as HTMLDialogElement;
    const select = dialog.querySelector<HTMLSelectElement>("select[name=service]");
    if (service && select) select.value = service;
    dialog.showModal();
  };
  return <button type="button" aria-haspopup="dialog" className={className} onClick={open}>{children}</button>;
}
