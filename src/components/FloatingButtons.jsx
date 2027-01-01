import React from "react";
import { PHONE, WA } from "../config.js";

// Site-wide floating Call + WhatsApp buttons (rendered once from App.jsx).
// Previously these lived only in the old Layout.jsx footer, which the
// redesigned homepage / NewLayout pages do not use — so they never showed
// on the home screen.
const CSS = `
.el-float{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:90;display:flex;flex-direction:column;gap:9px;align-items:flex-end;font-family:Montserrat,system-ui,sans-serif}
.el-float a{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700;border-radius:999px;box-shadow:0 10px 28px rgba(5,61,42,.35);transition:transform .18s ease,box-shadow .18s ease}
.el-float a:hover{transform:translateY(-2px);box-shadow:0 14px 34px rgba(5,61,42,.45)}
.el-float .el-wa{background:linear-gradient(135deg,#25d366,#128c7e);color:#fff;padding:8px 15px 8px 11px;border:2px solid rgba(255,255,255,.85)}
.el-float .el-call{background:linear-gradient(135deg,#064e35,#053d2a);color:#fff;padding:8px 15px 8px 11px;border:2px solid #c9a227}
.el-float svg{width:20px;height:20px;flex:none}
.el-float .el-txt{display:flex;flex-direction:column;line-height:1.15;text-align:left}
.el-float .el-txt small{font-size:.60rem;font-weight:600;letter-spacing:.6px;text-transform:uppercase;opacity:.85}
.el-float .el-txt b{font-size:.85rem;letter-spacing:.2px}
.el-float .el-call .el-txt b{color:#e8c877}
@media(max-width:640px){
  .el-float{right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));gap:8px}
  .el-float a{width:48px;height:48px;padding:0;justify-content:center;border-radius:50%}
  .el-float .el-txt{display:none}
  .el-float svg{width:23px;height:23px}
}
`;

const WA_ICON = (
  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7L4.6 28l6.3-1.6c1.5.8 3.3 1.3 5.1 1.3 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.6 0-3.2-.4-4.6-1.3l-.3-.2-3.7 1 1-3.6-.2-.4a9.7 9.7 0 0 1-1.5-5.3C6.7 9.5 10.9 5.4 16 5.4s9.3 4.1 9.3 9.2-4.1 10.1-9.3 10.1zm5.1-7.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.1-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4z"/></svg>
);
const CALL_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>
);

export default function FloatingButtons() {
  const waText = encodeURIComponent("Hi, I am interested in Eldeco projects. Please share price, floor plans and site visit details.");
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="el-float">
        <a className="el-call" href={`tel:+91${PHONE}`} aria-label={`Call +91 ${PHONE}`}>
          {CALL_ICON}
          <span className="el-txt"><small>Call Now</small><b>+91 97160 07900</b></span>
        </a>
        <a className="el-wa" href={`https://wa.me/${WA}?text=${waText}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          {WA_ICON}
          <span className="el-txt"><small>WhatsApp</small><b>Chat With Us</b></span>
        </a>
      </div>
    </>
  );
}
