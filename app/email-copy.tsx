"use client";
import {useEffect, useRef, useState} from "react";

export default function EmailCopy({showRoute = true}: {showRoute?: boolean}) {
  const email = "yxcastillo@gmail.com";
  const [status, setStatus] = useState("");
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(reset.current), []);
  async function copy() {
    clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied to clipboard");
      reset.current = setTimeout(() => setStatus(""), 2500);
    } catch {
      setStatus("Couldn’t copy automatically. Select and copy the email address.");
    }
  }
  return <span className="email-copy-wrap">
    {showRoute && <><span className="email-route-label">Let’s map it out!</span>
    <svg className="email-route-arrow" viewBox="0 0 32 104" aria-hidden="true" fill="none" stroke="currentColor"><path d="M16 1v71" strokeWidth="2" strokeDasharray="5 5"/><path d="M16 73v26m-9-9 9 10 9-10" strokeWidth="2" strokeLinejoin="round"/></svg></>}
    <button className="email-copy" type="button" onClick={copy} aria-label={`Copy email address: ${email}`}>
      <span>{email}</span>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        {status === "Copied to clipboard" ? <path d="m5 12 4 4L19 6"/> : <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>}
      </svg>
    </button>
    <small role="status">{status}</small>
    {status.startsWith("Couldn") && <input aria-label="Email address for manual copying" readOnly value={email} onFocus={event => event.currentTarget.select()}/>}
  </span>;
}
