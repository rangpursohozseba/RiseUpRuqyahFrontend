import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Droplet,
  ShieldCheck,
  Activity,
  Sparkles,
  Heart,
  Clock,
  UserCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Hijama & Cupping Therapy | Rise Up Ruqyah & Hijama Center",
  description:
    "Explore traditional Hijama and cupping therapy, including wet cupping and dry cupping, at Rise Up Ruqyah & Hijama Center.",
};

const HIGHLIGHTS = [
  { icon: Droplet, title: "Wet Cupping", subtitle: "Traditional Hijama" },
  { icon: Activity, title: "Dry Cupping", subtitle: "Non-invasive Cupping" },
  { icon: ShieldCheck, title: "Hygienic Practice", subtitle: "Safety Focused" },
  { icon: UserCheck, title: "Professional Care", subtitle: "Individual Attention" },
];

const BENEFITS = [
  "May help relieve certain types of muscle pain and tension",
  "May promote relaxation and temporary relief of discomfort",
  "Traditional Hijama practice rooted in Islamic tradition",
  "Personalized treatment based on individual suitability",
];

const CUPPING_SERVICES = [
  {
    icon: Droplet,
    title: "Wet Cupping (Hijama)",
    description:
      "Traditional Hijama involving suction followed by controlled superficial skin incisions and cupping.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=85",
  },
  {
    icon: Activity,
    title: "Dry Cupping",
    description:
      "A non-invasive cupping technique that uses suction cups without making skin incisions.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85",
  },
  {
    icon: Sparkles,
    title: "Cupping Therapy Sessions",
    description:
      "Structured cupping sessions with attention to comfort, technique and individual needs.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85",
  },
  {
    icon: UserCheck,
    title: "Personalized Hijama",
    description:
      "Individual consultation to determine suitable cupping techniques and treatment areas.",
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=85",
  },
];

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=90",
  about:
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85",
};

export default function HijamaPage() {
  return (
    <main className="bg-background text-foreground overflow-hidden">
      {/* Hero Section */}
      <section className="border-border from-muted via-background to-primary/10 relative border-b bg-gradient-to-br">
        <div className="container mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative z-10 mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">
              <div className="border-primary/20 bg-primary/5 text-primary mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wider sm:text-sm">
                <Droplet className="h-4 w-4" />
                HIJAMA & CUPPING THERAPY
              </div>

              <h1 className="text-primary font-serif text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                Hijama
                <span className="text-foreground mt-2 block">Traditional Cupping Therapy</span>
              </h1>

              <p className="text-muted-foreground mx-auto mt-6 max-w-lg text-sm leading-7 sm:text-base lg:mx-0 lg:text-lg">
                Discover wet cupping and dry cupping therapy through traditional Hijama practices,
                with a focus on professional technique, hygiene and personal care.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Link
                  href="/book-appointment?service=hijama"
                  className="bg-primary text-primary-foreground shadow-primary/20 hover:bg-primary/90 focus-visible:ring-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold shadow-lg transition-all hover:-translate-y-1 focus-visible:ring-2 focus-visible:outline-none"
                >
                  Book Hijama Session
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="#cupping-types"
                  className="border-border bg-background/80 hover:border-primary hover:text-primary inline-flex min-h-12 items-center justify-center rounded-full border px-7 py-3 text-sm font-semibold transition-colors"
                >
                  Explore Cupping Types
                </Link>
              </div>

              <div className="text-muted-foreground mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm lg:justify-start">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="text-primary h-4 w-4" />
                  Wet Cupping
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="text-primary h-4 w-4" />
                  Dry Cupping
                </span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div className="bg-primary/10 absolute -inset-4 rounded-[2rem] blur-2xl" />

              <div className="border-border bg-card relative aspect-[4/3] overflow-hidden rounded-3xl border shadow-2xl sm:aspect-[5/4] lg:aspect-[4/3]">
                <Image
                  src={IMAGES.hero}
                  alt="Cupping therapy treatment environment"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/20 bg-black/35 p-4 text-white backdrop-blur-md sm:right-6 sm:bottom-6 sm:left-6 sm:p-5">
                  <p className="font-serif text-lg font-semibold sm:text-2xl">
                    Hijama & Cupping Therapy
                  </p>
                  <p className="mt-1 text-xs text-white/80 sm:text-sm">
                    Traditional wet and dry cupping practices.
                  </p>
                </div>
              </div>

              <div className="border-border bg-card absolute -bottom-5 -left-3 hidden rounded-2xl border p-4 shadow-xl sm:block lg:-left-7">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 text-primary flex h-11 w-11 items-center justify-center rounded-full">
                    <Droplet className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Cupping Therapy</p>
                    <p className="text-muted-foreground text-xs">Wet & dry techniques</p>
                  </div>
                </div>
              </div>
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

      {/* About Hijama */}
      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="relative mx-auto w-full max-w-xl">
            <div className="bg-primary/10 absolute -right-5 -bottom-5 h-2/3 w-2/3 rounded-3xl" />

            <div className="border-border relative aspect-[5/4] overflow-hidden rounded-3xl border shadow-xl">
              <Image
                src={IMAGES.about}
                alt="Cupping therapy treatment environment"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="border-border bg-card absolute right-4 -bottom-5 left-4 rounded-2xl border p-4 shadow-lg sm:right-auto sm:left-8 sm:min-w-64">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                  <Droplet className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">Wet & Dry Cupping</p>
                  <p className="text-muted-foreground text-xs">Two traditional techniques</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 lg:pt-0">
            <p className="text-primary text-xs font-bold tracking-[0.2em]">
              ABOUT HIJAMA & CUPPING
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
              What is Cupping Therapy?
            </h2>

            <div className="bg-primary mt-5 h-1 w-16 rounded-full" />

            <p className="text-muted-foreground mt-6 text-sm leading-8 sm:text-base">
              Cupping therapy is a traditional technique that uses specially designed cups to create
              suction on the skin. Hijama commonly refers to wet cupping, a practice with a special
              place in Islamic tradition.
            </p>

            <p className="text-muted-foreground mt-4 text-sm leading-8 sm:text-base">
              Cupping is generally categorized into two main techniques: wet cupping and dry
              cupping. They differ in how the treatment is performed.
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
          </div>
        </div>
      </section>

      {/* Cupping Types */}
      <section
        id="cupping-types"
        className="border-border bg-muted/40 border-y py-16 sm:py-20 lg:py-24"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-primary text-xs font-bold tracking-[0.2em]">TYPES OF CUPPING</p>

            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
              Wet Cupping & Dry Cupping
            </h2>

            <p className="text-muted-foreground mt-4 text-sm leading-7 sm:text-base">
              Understand the two main approaches to traditional cupping therapy.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14">
            {/* Wet Cupping */}
            <article className="group border-border bg-card overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="bg-muted relative aspect-[16/9] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1100&q=85"
                  alt="Traditional cupping therapy environment"
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="text-primary absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-xs font-bold">
                  TRADITIONAL HIJAMA
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 text-primary flex h-12 w-12 items-center justify-center rounded-xl">
                    <Droplet className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold sm:text-2xl">Wet Cupping (Hijama)</h3>
                </div>

                <p className="text-muted-foreground mt-5 text-sm leading-7 sm:text-base">
                  Wet cupping is a traditional Hijama technique in which suction is applied to the
                  skin, followed by small, controlled superficial incisions and further suction.
                </p>

                <ul className="mt-5 space-y-3">
                  {[
                    "Involves controlled superficial skin incisions",
                    "Uses specialized suction cups",
                    "Requires strict hygiene and sterile equipment",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/book-appointment?service=hijama"
                  className="text-primary mt-7 inline-flex items-center gap-2 text-sm font-semibold hover:gap-3"
                >
                  Book Hijama Session
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>

            {/* Dry Cupping */}
            <article className="group border-border bg-card overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="bg-muted relative aspect-[16/9] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1100&q=85"
                  alt="Cupping and wellness treatment setting"
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="text-primary absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-xs font-bold">
                  NON-INVASIVE CUPPING
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 text-primary flex h-12 w-12 items-center justify-center rounded-xl">
                    <Activity className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold sm:text-2xl">Dry Cupping</h3>
                </div>

                <p className="text-muted-foreground mt-5 text-sm leading-7 sm:text-base">
                  Dry cupping uses suction cups placed on the skin without making incisions. It is a
                  non-invasive cupping technique.
                </p>

                <ul className="mt-5 space-y-3">
                  {[
                    "Does not involve skin incisions",
                    "Uses suction to create negative pressure",
                    "Focuses on temporary muscle comfort and relaxation",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/book-appointment?service=hijama"
                  className="text-primary mt-7 inline-flex items-center gap-2 text-sm font-semibold hover:gap-3"
                >
                  Book Cupping Session
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-primary text-xs font-bold tracking-[0.2em]">OUR TREATMENT SERVICES</p>

          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
            Our Cupping Services
          </h2>

          <p className="text-muted-foreground mt-4 text-sm leading-7 sm:text-base">
            Explore our Hijama and cupping services, with attention to your comfort and individual
            needs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {CUPPING_SERVICES.map((service) => {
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

                  <div className="text-primary absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/90 shadow-lg">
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
                    href="/book-appointment?service=hijama"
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
      </section>

      {/* Safety Notice */}
      <section className="container mx-auto px-4 pb-4 sm:px-6 lg:px-8">
        <div className="border-primary/20 bg-primary/5 flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-start sm:p-7">
          <div className="bg-primary/10 text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
            <ShieldCheck className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-foreground font-bold">Safe & Hygienic Cupping Practice</h3>

            <p className="text-muted-foreground mt-2 text-sm leading-7">
              Wet cupping involves breaking the skin and carries risks such as infection, bleeding
              and scarring. Proper sterilization, single-use sterile equipment and trained
              practitioners are essential. Cupping may not be suitable for everyone. Consult a
              qualified healthcare professional before treatment, particularly if you have a medical
              condition or take blood-thinning medication.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="bg-primary text-primary-foreground relative overflow-hidden rounded-3xl px-6 py-12 shadow-xl sm:px-10 sm:py-16 lg:px-16">
          <div className="border-primary-foreground/10 pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full border" />
          <div className="border-primary-foreground/10 pointer-events-none absolute -top-14 -right-10 h-52 w-52 rounded-full border" />
          <div className="bg-primary-foreground/5 pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full blur-2xl" />

          <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
            <div className="max-w-2xl">
              <div className="bg-primary-foreground/10 mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                <Droplet className="text-primary-foreground h-6 w-6" />
              </div>

              <h2 className="font-serif text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">
                Experience Hijama & Cupping
              </h2>

              <p className="text-primary-foreground/80 mt-4 text-sm leading-7 sm:text-base">
                Contact us to learn more about wet cupping, dry cupping and available Hijama
                sessions.
              </p>
            </div>

            <Link
              href="/book-appointment?service=hijama"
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
