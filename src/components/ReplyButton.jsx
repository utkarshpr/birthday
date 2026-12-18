import { CONFIG } from "../config";

export default function ReplyButton() {
  const href = `https://wa.me/${CONFIG.whatsappNumber || ""}?text=${encodeURIComponent(CONFIG.replyMessage)}`;
  return (
    <section className="reply section-pad" id="reply">
      <p className="script">Did it make you smile?</p>
      <a className="button button-primary" href={href} target="_blank" rel="noopener noreferrer">Tell {CONFIG.yourName} <span aria-hidden="true">💌</span></a>
    </section>
  );
}
