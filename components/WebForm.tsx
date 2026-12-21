"use client";

import { useState } from "react";
import { WEB3FORMS_ACCESS_KEY, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

// Shared Web3Forms form shell for the warranty-claim and certificate-of-insurance
// request forms. Same delivery path as components/LeadForm.tsx (no backend):
// every submission lands in the inbox tied to WEB3FORMS_ACCESS_KEY, with the
// subject line telling the office which kind of request it is.

export type WebFormField = {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "date" | "textarea" | "select";
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  options?: string[];
  half?: boolean;
  hint?: string;
};

export default function WebForm({
  id,
  subject,
  fields,
  submitLabel,
  successTitle,
  successBody,
}: {
  id: string;
  subject: string;
  fields: WebFormField[];
  submitLabel: string;
  successTitle: string;
  successBody: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  if (!WEB3FORMS_ACCESS_KEY) return null;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: "The Proud Paintbrush website",
          ...data,
        }),
      });
      if (res.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center shadow-sm" role="status">
        <p className="text-xl font-bold text-[#1a2e44] mb-2">{successTitle}</p>
        <p className="text-gray-600">{successBody}</p>
      </div>
    );
  }

  const input =
    "w-full border border-gray-300 rounded-md px-4 py-3 text-[#1a2e44] focus:outline-none focus:ring-2 focus:ring-[#4B83B2] focus:border-transparent";

  return (
    <form onSubmit={onSubmit} className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 shadow-sm">
      {/* honeypot — bots fill this, humans don't */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((f) => {
          const fid = `${id}-${f.name}`;
          const common = {
            id: fid,
            name: f.name,
            required: f.required,
            autoComplete: f.autoComplete,
            placeholder: f.placeholder,
            className: input,
            "aria-describedby": f.hint ? `${fid}-hint` : undefined,
          };
          return (
            <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
              <label htmlFor={fid} className="block text-sm font-medium text-[#1a2e44] mb-1">
                {f.label}
                {!f.required && <span className="text-gray-400 font-normal"> (optional)</span>}
              </label>
              {f.type === "textarea" ? (
                <textarea {...common} rows={5} />
              ) : f.type === "select" ? (
                <select {...common} defaultValue="">
                  <option value="" disabled>
                    Choose one
                  </option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input {...common} type={f.type ?? "text"} />
              )}
              {f.hint && (
                <p id={`${fid}-hint`} className="text-xs text-gray-500 mt-1">
                  {f.hint}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full bg-[#4B83B2] hover:bg-[#1a2e44] text-white font-bold px-6 py-3 rounded-md transition-colors disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : submitLabel}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-600 text-center mt-3" role="alert">
          Something went wrong. Please call{" "}
          <a href={`tel:${PHONE_TEL}`} className="font-medium underline">
            {PHONE_DISPLAY}
          </a>{" "}
          instead.
        </p>
      )}
    </form>
  );
}
