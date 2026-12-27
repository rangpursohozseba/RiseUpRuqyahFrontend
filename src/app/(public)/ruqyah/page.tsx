import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  BookOpen,
  ShieldCheck,
  Heart,
  HeartHandshake,
  Brain,
  Users,
  Home,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Ruqyah Services | Rise Up Ruqyah & Hijama Center",
  description:
    "Professional Ruqyah services for spiritual protection, peace of mind and well-being, following the Quran and authentic Sunnah.",
};

const HIGHLIGHTS = [
  { icon: BookOpen, title: "Quran & Sunnah", subtitle: "Based Treatment" },
  { icon: ShieldCheck, title: "Safe & Shariah", subtitle: "Compliant" },
  { icon: Heart, title: "For All Ages", subtitle: "Compassionate Care" },
  { icon: HeartHandshake, title: "Personal Care", subtitle: "With Compassion" },
];

const BENEFITS = [
  "Protection through Quranic recitation and authentic Du'a",
  "Spiritual guidance and emotional support",
  "A compassionate and comfortable environment",
];

const RUQYAH_SERVICES = [
  {
    icon: ShieldCheck,
    title: "General Ruqyah",
    description: "Spiritual support through Quranic recitation and authentic supplications.",
    image:
      "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=800&q=85",
  },
  {
    icon: Brain,
    title: "Mental & Emotional Support",
    description: "Compassionate spiritual support during difficult emotional experiences.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=85",
  },
  {
    icon: Users,
    title: "Children Ruqyah",
    description: "Gentle, age-appropriate spiritual care for children.",
    image:
      "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=800&q=85",
  },
  {
    icon: Home,
    title: "Home Visit",
    description: "Convenient spiritual care in the comfort of your home.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85",
  },
];

const IMAGE = {
  hero: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1400&q=90",
  about:
    "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1200&q=85",
};

export default function RuqyahPage() {
  return (
    <main className="bg-background text-foreground overflow-hidden">
      {/* Hero */}
      <section className="border-border from-muted via-background to-primary/10 relative border-b bg-gradient-to-br">
        <div className="container mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Hero Content */}
            <div className="relative z-10 mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">
              <div className="border-primary/20 bg-primary/5 text-primary mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wider sm:text-sm">
                <Sparkles className="h-4 w-4" />
                SPIRITUAL HEALING & ISLAMIC CARE
              </div>

              <h1 className="text-primary font-serif text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                Ruqyah
                <span className="text-foreground mt-2 block">Healing with the Quran & Sunnah</span>
              </h1>

              <p className="text-muted-foreground mx-auto mt-6 max-w-lg text-sm leading-7 sm:text-base lg:mx-0 lg:text-lg">
                Seek spiritual protection, peace of mind and well-being through Quranic recitation
                and authentic Sunnah-based practices.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Link
                  href="/book-appointment?service=ruqyah"
                  className="bg-primary text-primary-foreground shadow-primary/20 hover:bg-primary/90 focus-visible:ring-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold shadow-lg transition-all hover:-translate-y-1 focus-visible:ring-2 focus-visible:outline-none"
                >
                  Book a Session
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/resources/what-is-ruqyah"
                  className="border-border bg-background/80 hover:border-primary hover:text-primary inline-flex min-h-12 items-center justify-center rounded-full border px-7 py-3 text-sm font-semibold transition-colors"
                >
                  Learn About Ruqyah
                </Link>
              </div>

              <div className="text-muted-foreground mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm lg:justify-start">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="text-primary h-4 w-4" />
                  Quran & Sunnah Based
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="text-primary h-4 w-4" />
                  Compassionate Care
                </span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div className="bg-primary/10 absolute -inset-4 rounded-[2rem] blur-2xl" />

              <div className="border-border bg-card relative aspect-[4/3] overflow-hidden rounded-3xl border shadow-2xl sm:aspect-[5/4] lg:aspect-[4/3]">
                <Image
                  src={IMAGE.hero}
                  alt="Holy Quran and Islamic spiritual environment"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/20 bg-black/35 p-4 text-white backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-6 sm:p-5">
                  <p className="font-serif text-lg font-semibold sm:text-2xl">
                    Find Peace Through Faith
                  </p>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">
                    Seeking protection and healing through the Quran.
                  </p>
                </div>
              </div>

              {/*<div className="border-border bg-card absolute -bottom-5 -left-3 hidden rounded-2xl border p-4 shadow-xl sm:block lg:-left-7">*/}
              {/*  <div className="flex items-center gap-3">*/}
              {/*    <div className="bg-primary/10 text-primary flex h-11 w-11 items-center justify-center rounded-full">*/}
              {/*      <BookOpen className="h-5 w-5" />*/}
              {/*    </div>*/}
              {/*    <div>*/}
              {/*      <p className="text-sm font-bold">Quran & Sunnah</p>*/}
              {/*      <p className="text-muted-foreground text-xs">Faith-based approach</p>*/}
              {/*    </div>*/}
              {/*  </div>*/}
              {/*</div>*/}
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="container mx-auto px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group border-border bg-card hover:border-primary/40 flex flex-col items-center justify-center rounded-2xl border px-3 py-6 text-center transition-all hover:-translate-y-1 hover:shadow-lg sm:px-5 sm:py-7"
              >
                <div className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground flex h-12 w-12 items-center justify-center rounded-2xl transition-colors">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>

                <h3 className="text-card-foreground mt-4 text-sm font-bold sm:text-base">
                  {item.title}
                </h3>

                <p className="text-muted-foreground mt-1 text-xs sm:text-sm">{item.subtitle}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* About Ruqyah */}
      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          {/* About Image */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="bg-primary/10 absolute -right-5 -bottom-5 h-2/3 w-2/3 rounded-3xl" />

            <div className="border-border relative aspect-[5/4] overflow-hidden rounded-3xl border shadow-xl">
              <Image
                src={IMAGE.about}
                alt="Islamic book and spiritual reflection"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="border-border bg-card absolute right-4 -bottom-5 left-4 rounded-2xl border p-4 shadow-lg sm:right-auto sm:left-8 sm:min-w-64">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">Care With Compassion</p>
                  <p className="text-muted-foreground text-xs">Faith, care and understanding</p>
                </div>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="pt-5 lg:pt-0">
            <p className="text-primary text-xs font-bold tracking-[0.2em]">ABOUT RUQYAH</p>

            <h2 className="mt-3 font-serif text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
              What is Ruqyah?
            </h2>

            <div className="bg-primary mt-5 h-1 w-16 rounded-full" />

            <p className="text-muted-foreground mt-6 text-sm leading-8 sm:text-base">
              Ruqyah is a spiritual practice involving verses from the Holy Quran, authentic
              Du&apos;a and remembrance of Allah (Dhikr). Muslims seek Allah&apos;s protection and
              healing through these practices.
            </p>

            <div className="mt-8 space-y-4">
              {BENEFITS.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <div className="bg-primary/10 text-primary mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <p className="text-foreground text-sm leading-6 sm:text-base">{benefit}</p>
                </div>
              ))}
            </div>

            <Link
              href="/resources/what-is-ruqyah"
              className="text-primary mt-9 inline-flex items-center gap-2 text-sm font-bold transition-all hover:gap-4"
            >
              Explore Ruqyah
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-border bg-muted/40 border-y py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-primary text-xs font-bold tracking-[0.2em]">HOW WE CAN HELP</p>

            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
              Our Ruqyah Services
            </h2>

            <p className="text-muted-foreground mt-4 text-sm leading-7 sm:text-base">
              Compassionate, faith-based services designed to support individuals and families.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {RUQYAH_SERVICES.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group border-border bg-card hover:border-primary/40 overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="bg-muted relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                    <div className="text-primary absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/90 shadow-lg backdrop-blur">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="text-card-foreground text-base font-bold sm:text-lg">
                      {service.title}
                    </h3>

                    <p className="text-muted-foreground mt-3 min-h-12 text-sm leading-6">
                      {service.description}
                    </p>

                    <Link
                      href="/book-appointment?service=ruqyah"
                      className="text-primary mt-5 inline-flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
                    >
                      Book Service
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="bg-primary text-primary-foreground relative overflow-hidden rounded-3xl px-6 py-12 shadow-xl sm:px-10 sm:py-16 lg:px-16">
          {/* Decorative elements */}
          <div className="border-primary-foreground/10 pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full border" />
          <div className="border-primary-foreground/10 pointer-events-none absolute -top-14 -right-10 h-52 w-52 rounded-full border" />
          <div className="bg-primary-foreground/5 pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full blur-2xl" />

          <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
            <div className="max-w-2xl">
              <div className="bg-primary-foreground/10 mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                <HeartHandshake className="text-primary-foreground h-6 w-6" />
              </div>

              <h2 className="font-serif text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">
                Take the First Step Towards Peace
              </h2>

              <p className="text-primary-foreground/80 mt-4 text-sm leading-7 sm:text-base">
                Connect with us to learn more about our Ruqyah services and schedule your
                appointment.
              </p>
            </div>

            <Link
              href="/book-appointment?service=ruqyah"
              className="bg-accent text-accent-foreground focus-visible:ring-primary-foreground inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold shadow-lg transition-all hover:-translate-y-1 hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none sm:w-auto"
            >
              Book Appointment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
