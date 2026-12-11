import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Youtube, CheckCircle2, Loader2 } from "lucide-react";
import { submitContactForm } from "@/lib/api/forms.functions";
import wk8 from "@/assets/workshop8.jpeg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Pan African Women Projects" },
      { name: "description", content: "Reach PAWP's head office in Sandton, South Africa and our West Africa regional office in Abuja, Nigeria." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="relative pt-40 pb-32 bg-primary text-white overflow-hidden">
        <img src={wk8} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/80 to-primary" />
        <div className="container-pa relative">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Get in Touch</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-3xl text-balance">
            Let's build Africa <span className="italic text-gold">together.</span>
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container-pa grid gap-12 lg:grid-cols-12">
          {/* Form */}
          <ContactForm />

          {/* Offices */}
          <div className="lg:col-span-5 space-y-6">
            <Office
              tag="Head Office"
              title="Sandton, South Africa"
              address={["2nd Floor West Towers", "Nelson Mandela Square, Maude Street", "Sandton 2196, Republic of South Africa"]}
              phone="+27 84 532 6837"
              email={["info@panafricanwomenprojects.org", "pawpsouthafrica@gmail.com"]}
            />
            <Office
              tag="West African Regional Office"
              title="Abuja, Nigeria"
              address={["Suite 408, 4th Floor, Adamawa Plaza", "Plot 1099, 1st Avenue", "Central Business Center", "Federal Capital Territory, Abuja, Nigeria"]}
              phone={["+234 802 076 5437", "+234 818 999 9299"]}
              email="wa@panafricanwomenprojects.org"
            />
            <Office
              tag="Sierra Leone Office"
              title="Freetown, Sierra Leone"
              address={["13 Whenzle Street", "Freetown - Sierra Leone"]}
              phone="+232 73 926 117"
              email="info@panafricanwomenprojects.org"
            />
            <Office
              tag="Liberia Office"
              title="Monrovia, Liberia"
              address={["House 1, Sheriff Beach Estate", "Congo Town", "Monrovia, Liberia"]}
              phone="+231 8882 81157"
              email="liberia@panafricanwomenprojects.org"
            />

            {/* Social Media */}
            <div className="rounded-3xl border border-border bg-card p-8">
              <div className="text-xs uppercase tracking-widest text-gold font-semibold">Follow Us</div>
              <h3 className="mt-2 text-2xl font-display">Stay Connected</h3>
              <p className="mt-3 text-sm text-muted-foreground">Follow our work and impact across Africa on social media.</p>
              <div className="mt-5 flex gap-3">
                {[
                  { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=100068791573921", label: "Facebook" },
                  { Icon: Twitter, href: "https://x.com/pawproject2", label: "X (Twitter)" },
                  { Icon: Instagram, href: "https://www.instagram.com/pawpafrica/", label: "Instagram" },
                  { Icon: Youtube, href: "https://www.youtube.com/@panafricanwomenprojects287", label: "YouTube" },
                ].map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="rounded-full border border-border p-3 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const fd = new FormData(formEl);
    const get = (k: string) => ((fd.get(k) as string) || "").trim();
    setError(null);
    setStatus("sending");
    try {
      const res = await submitContactForm({
        data: {
          name: get("name"),
          email: get("email"),
          organization: get("org"),
          subject: get("subject"),
          message: get("message"),
          website: get("website"),
        },
      });
      if (!res.ok) {
        setError(res.message);
        setStatus("idle");
        return;
      }
      formEl.reset();
      setStatus("sent");
    } catch {
      setError("Please check your details and try again.");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div className="lg:col-span-7 rounded-3xl border border-border bg-card p-10 flex flex-col items-center justify-center text-center">
        <CheckCircle2 className="h-14 w-14 text-green-500 mb-5" />
        <h2 className="text-2xl font-display">Thank you, your message has been sent.</h2>
        <p className="mt-3 text-muted-foreground max-w-md">
          We've emailed you a confirmation and our team will get back to you as soon as possible.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-8 rounded-full border border-border px-8 py-3 font-semibold hover:bg-secondary">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="lg:col-span-7 rounded-3xl border border-border bg-card p-10 space-y-6" onSubmit={onSubmit}>
      <h2 className="text-2xl font-display">Send us a message</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Full name" name="name" autoComplete="name" />
        <Field label="Email address" name="email" type="email" autoComplete="email" />
        <Field label="Organization" name="org" required={false} autoComplete="organization" />
        <Field label="Subject" name="subject" required={false} />
      </div>
      <div>
        <label htmlFor="message" className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Message</label>
        <textarea id="message" name="message" rows={6} required maxLength={5000} className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" />
      </div>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={status === "sending"} className="inline-flex items-center rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-gold hover:text-gold-foreground transition-colors disabled:opacity-60">
          {status === "sending" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {status === "sending" ? "Sending…" : "Send Message"}
        </button>
        <button
          type="button"
          onClick={(e) => {
            const formEl = e.currentTarget.form;
            const subject = formEl?.elements.namedItem("subject") as HTMLInputElement | null;
            if (subject) subject.value = "Partnership Enquiry";
            (formEl?.elements.namedItem("message") as HTMLTextAreaElement | null)?.focus();
          }}
          className="rounded-full border border-border px-8 py-3.5 font-semibold hover:bg-secondary"
        >
          Partnership Enquiry
        </button>
      </div>
    </form>
  );
}

function Field({ label, name, type = "text", required = true, autoComplete }: { label: string; name: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{label}</label>
      <input id={name} name={name} type={type} required={required} autoComplete={autoComplete} maxLength={200} className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" />
    </div>
  );
}

function Office({ tag, title, address, phone, email }: { tag: string; title: string; address: string[]; phone: string | string[]; email: string | string[] }) {
  const phones = Array.isArray(phone) ? phone : [phone];
  const emails = Array.isArray(email) ? email : [email];
  return (
    <div className="rounded-3xl border border-border bg-card p-8">
      <div className="text-xs uppercase tracking-widest text-gold font-semibold">{tag}</div>
      <h3 className="mt-2 text-2xl font-display">{title}</h3>
      <div className="mt-5 space-y-3 text-sm">
        <div className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /><div>{address.map((l) => <div key={l}>{l}</div>)}</div></div>
        <div className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" /><div>{phones.map((p) => <div key={p}>{p}</div>)}</div></div>
        <div className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" /><div>{emails.map((e) => <a key={e} href={`mailto:${e}`} className="block hover:text-primary">{e}</a>)}</div></div>
      </div>
    </div>
  );
}
