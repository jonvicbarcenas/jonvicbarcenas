import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileDown,
  GitBranch,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import type { FormEvent } from "react";
import { RESUME_URL } from "@/lib/links";

type ContactAppProps = {
  status: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function ContactApp({ status, onSubmit }: ContactAppProps) {
  return (
    <div className="contact-app app-scroll">
      <div className="contact-intro page-head">
        <div>
          <h2>Let&apos;s build something useful.</h2>
          <p>I&apos;m looking for internships in software engineering, QA and testing, cloud, or DevOps, and I&apos;m open to freelance projects like the Pickle Nomads portal.</p>
        </div>
      </div>

      <div className="contact-grid">
        <form className="message-card" onSubmit={onSubmit}>
          <div className="field-grid">
            <label>
              <span>Your name</span>
              <input name="name" type="text" autoComplete="name" placeholder="Jane Doe" required />
            </label>
            <label>
              <span>Email address</span>
              <input name="email" type="email" autoComplete="email" placeholder="jane@example.com" required />
            </label>
          </div>
          <label>
            <span>Subject</span>
            <input name="subject" type="text" placeholder="Project collaboration" required />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" placeholder="Tell me a little about what you are working on…" required />
          </label>
          <div className="message-footer">
            <p aria-live="polite">{status || "This opens your default mail application."}</p>
            <button className="suggested-action" type="submit"><Send aria-hidden="true" />Send message</button>
          </div>
        </form>

        <aside className="contact-details">
          <section>
            <h3>Contact details</h3>
            <a href="mailto:jonvicbarcenas1@gmail.com">
              <span><Mail aria-hidden="true" /></span>
              <div><small>Email</small><strong>jonvicbarcenas1@gmail.com</strong></div>
            </a>
            <a href="tel:+639944824476">
              <span><Phone aria-hidden="true" /></span>
              <div><small>Phone</small><strong>+63 994 482 4476</strong></div>
            </a>
            <div className="contact-row">
              <span><MapPin aria-hidden="true" /></span>
              <div><small>Location</small><strong>Cebu, Philippines</strong></div>
            </div>
          </section>

          <section>
            <h3>Find me online</h3>
            <div className="social-buttons">
              <a href="https://github.com/jonvicbarcenas" target="_blank" rel="noreferrer"><GitBranch />GitHub<ArrowUpRight /></a>
              <a href="https://linkedin.com/in/jonvicbarcenas" target="_blank" rel="noreferrer"><BriefcaseBusiness />LinkedIn<ArrowUpRight /></a>
              <a href={RESUME_URL} target="_blank" rel="noreferrer"><FileDown />Resume<ArrowUpRight /></a>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
