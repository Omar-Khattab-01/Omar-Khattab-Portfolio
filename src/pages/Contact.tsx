import { useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Profiles, ResumeLink } from "@/components/layout/Links";

const fields = [
  { name: "name", label: "Name", limit: 100 },
  { name: "email", label: "Email", limit: 255 },
  { name: "subject", label: "Subject", limit: 200 },
  { name: "message", label: "Message", limit: 2000 },
];

export default function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const success = useRef<HTMLDivElement>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values: Record<string, string> = {};
    const invalid: Record<string, string> = {};
    for (const { name, label, limit } of fields) {
      const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
      values[name] = field.value.trim();
      if (!values[name]) invalid[name] = label + " is required.";
      else if (field.validity.typeMismatch) invalid[name] = "Enter a valid email address.";
      else if (values[name].length > limit) invalid[name] = "Use up to " + limit + " characters.";
    }
    setErrors(invalid);
    if (Object.keys(invalid).length) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    setStatus("sending");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("https://formspree.io/f/mrepoyjj", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error();
      setStatus("sent");
      requestAnimationFrame(() => success.current?.focus());
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeout);
    }
  }

  return (
    <section id="contact" className="block-section" tabIndex={-1} aria-labelledby="contact-title">
      <div className="wrap split">
        <div>
          <h2 id="contact-title">Contact</h2>
          <p>Have a question about my work or an idea for a transit tool? Send me a message.</p>
          <Profiles showLabels />
          <ResumeLink label="Download my résumé" />
        </div>
        {status === "sent" ? <div role="status" tabIndex={-1} ref={success}>
          <h3>Thanks for getting in touch.</h3>
          <p>Your message was sent.</p>
          <button className="button secondary" onClick={() => {
            setStatus("idle");
            requestAnimationFrame(() => document.getElementById("name")?.focus());
          }}>Write another message</button>
        </div> : <form onSubmit={submit} noValidate>
          {fields.map(({ name, label, limit }) => {
            const props = {
              id: name, name, required: true, maxLength: limit, disabled: status === "sending",
              "aria-invalid": Boolean(errors[name]),
              "aria-describedby": errors[name] ? name + "-error" : undefined,
              onChange: () => { if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" })); },
            };
            return (
              <label htmlFor={name} key={name}>
                {label}
                {name === "message" ? <textarea {...props} rows={5} /> :
                  <input {...props} type={name === "email" ? "email" : "text"} autoComplete={name === "subject" ? "off" : name} />}
                {errors[name] && <span id={name + "-error"}>{errors[name]}</span>}
              </label>
            );
          })}
          {status === "error" && <p role="alert">I can’t confirm your message went through. It’s still here, so you can try again or email me.</p>}
          <button className="button primary" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"} <Send size={17} />
          </button>
        </form>}
      </div>
    </section>
  );
}
