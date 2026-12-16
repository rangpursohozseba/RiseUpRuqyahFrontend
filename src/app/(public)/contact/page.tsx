import type { Metadata } from "next";
import { Mail, MapPin, Headphones } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Rise Up Ruqyah",
  description:
    "আমাদের সাথে যোগাযোগ করুন — Reach out to Rise Up Ruqyah for authentic Islamic spiritual guidance, questions, or support.",
};

const CONTACT_DETAILS = [
  {
    label: "Email Address",
    value: "contact@riseupruqyah.com",
    href: "mailto:contact@riseupruqyah.com",
    icon: Mail,
  },
  {
    label: "Our Location",
    value: "Rangpur, Bangladesh",
    href: null,
    icon: MapPin,
  },
  {
    label: "Response Time",
    value: "24/7 Support",
    href: null,
    icon: Headphones,
  },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    bg: "bg-[#1877F2]",
    label: "f",
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    bg: "bg-[#FF0000]",
    label: "▶",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    bg: "bg-secondary",
    label: "IG",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me",
    bg: "bg-[#25D366]",
    label: "WA",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Dark Teal Mosque Hero Banner (Left-Aligned Across All Screens) */}
      <section className="bg-primary relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1601480305171-622556cbd0ea?w=1600&auto=format&fit=crop&q=80')",
          }}
        />
        <div
          aria-hidden="true"
          className="from-primary/95 via-primary/85 to-primary/65 md:via-primary/80 absolute inset-0 -z-10 bg-linear-to-r md:to-transparent"
        />

        <div className="container mx-auto grid min-h-[220px] items-center px-5 py-12 sm:min-h-[280px] sm:px-6 sm:py-16 lg:min-h-[340px] lg:grid-cols-2 lg:px-8 lg:py-20">
          <div className="max-w-2xl text-left text-white">
            <h1 className="font-serif text-3xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Contact Us
            </h1>
            <p className="mt-3 text-base leading-relaxed text-white/95 sm:mt-5 sm:text-xl lg:text-2xl">
              <span className="font-semibold">আমাদের সাথে যোগাযোগ করুন</span>
            </p>
          </div>
          <div className="hidden lg:block" />
        </div>
      </section>

      {/* Main 2-Column Content */}
      <section className="container mx-auto px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Get in Touch */}
          <div className="space-y-7 text-left lg:col-span-5">
            <div className="space-y-3">
              <h2 className="text-foreground font-serif text-2xl font-bold tracking-tight sm:text-3xl">
                Get in Touch
              </h2>
              <p className="text-muted-foreground text-sm leading-7 sm:text-base">
                কোনো প্রশ্ন, পরামর্শ বা সহযোগিতার জন্য আমাদের সাথে যোগাযোগ করুন।
              </p>
            </div>

            <div className="space-y-5">
              {CONTACT_DETAILS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-3.5">
                    <span className="bg-primary/10 text-primary mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-foreground text-sm font-bold">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-muted-foreground hover:text-primary mt-0.5 block text-sm transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground mt-0.5 text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Follow Us */}
            <div className="border-border space-y-3 border-t pt-6">
              <h3 className="text-foreground font-serif text-base font-bold">Follow Us</h3>
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className={`${social.bg} flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white shadow-xs transition-transform hover:-translate-y-0.5`}
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Send a Message Form Card */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Bottom Spiritual Callout Banner */}
      <section className="border-border bg-muted/40 border-t">
        <div className="container mx-auto px-5 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
          <h2 className="text-primary font-serif text-2xl font-bold tracking-tight sm:text-3xl">
            Together for a
            <br />
            Healthier Soul
          </h2>
          <p className="text-muted-foreground mx-auto mt-3 max-w-md text-xs italic sm:text-sm">
            Let&apos;s build a peaceful and guided life, together.
          </p>
        </div>
      </section>
    </div>
  );
}
