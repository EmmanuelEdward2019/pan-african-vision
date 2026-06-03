import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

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
      <section className="pt-40 pb-16 bg-primary text-white">
        <div className="container-pa">
          <div className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Get in Touch</div>
          <h1 className="mt-4 text-5xl md:text-7xl font-display leading-[1] max-w-3xl text-balance">
            Let's build Africa <span className="italic text-gold">together.</span>
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container-pa grid gap-12 lg:grid-cols-12">
          {/* Form */}
          <form className="lg:col-span-7 rounded-3xl border border-border bg-card p-10 space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Thank you — we'll be in touch shortly."); }}>
            <h2 className="text-2xl font-display">Send us a message</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Full name" name="name" />
              <Field label="Email address" name="email" type="email" />
              <Field label="Organization" name="org" />
              <Field label="Subject" name="subject" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Message</label>
              <textarea rows={6} required className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-gold hover:text-gold-foreground transition-colors">Send Message</button>
              <button type="button" className="rounded-full border border-border px-8 py-3.5 font-semibold hover:bg-secondary">Partnership Enquiry</button>
            </div>
          </form>

          {/* Offices */}
          <div className="lg:col-span-5 space-y-6">
            <Office
              tag="Head Office"
              title="Sandton, South Africa"
              address={["2nd Floor West Towers", "Nelson Mandela Square, Maude Street", "Sandton 2196, Republic of South Africa"]}
              phone="+27 82 997 3018"
              email="pawpsouthafrica@gmail.com"
            />
            <Office
              tag="West Africa Regional Office"
              title="Abuja, Nigeria"
              address={["Suit 408, 4th Floor Adamawa Plaza", "Federal High Court, Central Business District", "Abuja, Nigeria"]}
              phone="+234 813 756 0767"
              email="info@panafricanwomenprojects.org"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{label}</label>
      <input id={name} name={name} type={type} required className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" />
    </div>
  );
}

function Office({ tag, title, address, phone, email }: { tag: string; title: string; address: string[]; phone: string; email: string }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-8">
      <div className="text-xs uppercase tracking-widest text-gold font-semibold">{tag}</div>
      <h3 className="mt-2 text-2xl font-display">{title}</h3>
      <div className="mt-5 space-y-3 text-sm">
        <div className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /><div>{address.map((l) => <div key={l}>{l}</div>)}</div></div>
        <div className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" />{phone}</div>
        <a href={`mailto:${email}`} className="flex gap-3 hover:text-primary"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" />{email}</a>
      </div>
    </div>
  );
}
