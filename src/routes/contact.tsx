import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { saveSubmission } from "@/lib/admin-store";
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
          <form className="lg:col-span-7 rounded-3xl border border-border bg-card p-10 space-y-6" onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const name = (fd.get("name") as string) || "";
            const email = (fd.get("email") as string) || "";
            const org = (fd.get("org") as string) || "";
            const subject = (fd.get("subject") as string) || "";
            saveSubmission({
              type: "contact",
              name,
              email,
              date: new Date().toISOString(),
              details: { organization: org, subject },
            });
            alert("Thank you — we'll be in touch shortly.");
            e.currentTarget.reset();
          }}>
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

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{label}</label>
      <input id={name} name={name} type={type} required className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" />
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
