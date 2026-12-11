import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, Check, ExternalLink, Plus, Quote } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type PackageTier = {
  name: string;
  badge?: string;
  description: string;
  /** Starting price, shown as "From {price}". Omit for quote-only tiers. */
  price?: string;
  /** Label shown instead of a price for quote-only tiers. */
  priceLabel?: string;
  features: string[];
  cta: string;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

type ProcessStep = {
  title: string;
  description: string;
};

type ShowcaseItem = {
  tag: string;
  projectTitle: string;
  projectDescription: string;
  highlights: string[];
};

type ShowcaseMeta = {
  domain: string;
  url: string;
  desktopImage: string;
  mobileImage: string;
  mobilePosition: string;
};

type FaqItem = {
  q: string;
  a: string;
};

const showcaseMeta: ShowcaseMeta[] = [
  {
    domain: "hajekjan.com",
    url: "https://www.hajekjan.com",
    desktopImage: "/images/showcase/hajekjan.png",
    mobileImage: "/images/showcase/hajekjan-mobile.png",
    mobilePosition: "center 45%",
  },
  {
    domain: "ravenbooks-two.vercel.app",
    url: "https://ravenbooks-two.vercel.app/",
    desktopImage: "/images/showcase/storebook.png",
    mobileImage: "/images/showcase/storebook-mobile.png",
    mobilePosition: "center top",
  },
];

function WaveBackground({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 150"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 h-40 w-full sm:h-48",
        className
      )}
    >
      <path
        d="M0,30 C240,55 480,10 720,25 C960,40 1200,10 1440,30 L1440,150 L0,150 Z"
        fill="#d8d2ea"
        opacity="0.35"
      />
      <path
        d="M0,55 C220,80 440,45 740,60 C1040,75 1220,45 1440,65 L1440,150 L0,150 Z"
        fill="#d8d2ea"
        opacity="0.65"
      />
      <path
        d="M0,80 C220,100 460,70 760,80 C1040,90 1220,70 1440,85 L1440,150 L0,150 Z"
        fill="#d8d2ea"
      />
    </svg>
  );
}

function NavyWave({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 h-12 w-full text-navy sm:h-16",
        className
      )}
    >
      <path
        d="M0,40 C240,10 480,70 720,40 C960,10 1200,60 1440,30 L1440,80 L0,80 Z"
        fill="currentColor"
        opacity="0.4"
      />
      <path
        d="M0,60 C260,30 520,80 780,55 C1040,30 1240,75 1440,50 L1440,80 L0,80 Z"
        fill="currentColor"
      />
    </svg>
  );
}

function BrowserFrame({
  domain,
  src,
  alt,
  sizes,
}: {
  domain: string;
  src: string;
  alt: string;
  sizes?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-border bg-muted px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-yellow/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-green/50" />
        <span className="ml-3 truncate rounded-md bg-background px-3 py-1 text-xs text-muted-foreground">
          {domain}
        </span>
      </div>
      <Image
        src={src}
        alt={alt}
        width={1400}
        height={900}
        sizes={sizes}
        className="w-full"
      />
    </div>
  );
}

/** A phone-shaped frame around a mobile screenshot. Size and placement come from `className`. */
function PhoneFrame({
  src,
  position,
  sizes,
  alt = "",
  fetchPriority,
  className,
}: {
  src: string;
  position: string;
  sizes: string;
  alt?: string;
  fetchPriority?: "high";
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden border-navy bg-navy", className)}>
      <Image
        src={src}
        alt={alt}
        width={585}
        height={1266}
        sizes={sizes}
        quality={95}
        fetchPriority={fetchPriority}
        className="aspect-[9/19] w-full object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

// Hero fan: one entry per phone; only this many showcase projects are shown.
const heroPhonePlacements = [
  "z-10 -translate-x-[38%] -rotate-6 hover:-translate-y-2 hover:-rotate-3",
  "translate-x-[38%] translate-y-8 rotate-6 hover:translate-y-6 hover:rotate-3",
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Home() {
  const t = useTranslations("Home");
  const tShowcase = useTranslations("Showcase");
  const showcaseItems = tShowcase.raw("items") as ShowcaseItem[];
  const tIntro = useTranslations("Intro");
  const introPoints = tIntro.raw("points") as string[];
  const tProcess = useTranslations("Process");
  const steps = tProcess.raw("steps") as ProcessStep[];
  const tTestimonials = useTranslations("Testimonials");
  const testimonials = tTestimonials.raw("items") as Testimonial[];
  const tFaq = useTranslations("Faq");
  const faqs = tFaq.raw("items") as FaqItem[];
  const tCta = useTranslations("Cta");
  const tPackages = useTranslations("Packages");
  const tiers = tPackages.raw("tiers") as PackageTier[];
  const formatTierPrice = (tier: PackageTier) =>
    tier.price ? tPackages("priceFrom", { price: tier.price }) : tier.priceLabel;
  const trustItems = [
    t("trust.direct"),
    t("trust.price", { price: tiers[0].price ?? "" }),
    t("trust.quote"),
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <main className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] w-full flex-col justify-center overflow-hidden bg-navy px-4 pt-10 pb-20 sm:pt-12 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 right-[10%] -z-10 hidden size-96 rounded-full bg-gold/10 blur-3xl lg:block"
        />

        <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
          <div className="relative -mt-3 flex flex-col items-center gap-6 text-center lg:-mt-12 lg:items-start lg:text-left">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/3 left-1/3 -z-10 hidden size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/15 blur-3xl lg:block 2xl:top-1/5 2xl:left-1/5"
            />
            <Badge className="h-6 border-gold/40 bg-gold/15 px-3 text-sm text-gold">
              {t("eyebrow")}
            </Badge>

            <h1 className="text-4xl font-semibold tracking-tight text-balance text-lavender sm:text-5xl lg:text-6xl">
              {t("title")}
            </h1>

            <p className="max-w-2xl text-lavender/80 sm:text-lg">
              {t("subtitle")}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 lg:justify-start">
              <Button
                size="lg"
                className="h-12 bg-gold px-6 text-base text-navy shadow-[0_8px_30px_-8px_rgba(229,185,60,0.6)] hover:bg-gold/90"
                nativeButton={false}
                render={<Link href="/contact" />}
              >
                {t("primaryCta")}
                <ArrowRight data-icon="inline-end" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 border-violet/50 bg-transparent px-6 text-base text-lavender hover:bg-white/10 hover:text-gold dark:bg-transparent dark:hover:bg-white/10"
                nativeButton={false}
                render={<Link href="/services" />}
              >
                {t("secondaryCta")}
              </Button>
            </div>

            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-sm text-lavender/80 lg:justify-start">
              {trustItems.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="size-4 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Fanned phones showing real projects */}
          <div className="relative mx-auto flex h-[26rem] w-full max-w-md items-center justify-center sm:h-[32rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -z-10 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/20 blur-3xl lg:hidden"
            />
            <div
              aria-hidden="true"
              className="absolute inset-10 hidden rounded-full bg-linear-to-br from-violet/40 to-gold/25 blur-3xl lg:block"
            />
            {showcaseMeta.slice(0, heroPhonePlacements.length).map((meta, index) => (
              <PhoneFrame
                key={meta.domain}
                src={meta.mobileImage}
                position={meta.mobilePosition}
                sizes="(min-width: 640px) 224px, 176px"
                alt={index === 0 ? t("imageAlt") : ""}
                fetchPriority={index === 0 ? "high" : undefined}
                className={cn(
                  "absolute w-44 rounded-[1.75rem] border-[5px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] ring-1 ring-white/15 transition-transform duration-500 sm:w-56 sm:rounded-[2.25rem]",
                  heroPhonePlacements[index]
                )}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="bg-muted/30 px-4 pt-20 pb-24 sm:pt-24">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {tShowcase("title")}
            </h2>
            <p className="mt-3 text-muted-foreground sm:text-lg">
              {tShowcase("subtitle")}
            </p>
          </div>

          <div className="mt-16 flex flex-col gap-24 lg:gap-32">
            {showcaseItems.map((item, index) => {
              const meta = showcaseMeta[index];
              const reversed = index % 2 === 1;
              return (
                <article
                  key={item.projectTitle}
                  className="reveal grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  <div
                    className={cn(
                      "relative pb-8 transition-transform duration-500 hover:-translate-y-1.5 lg:col-span-7",
                      reversed && "lg:order-2"
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-8 top-8 -bottom-2 rounded-full bg-linear-to-br from-primary/30 to-brand-purple/30 blur-3xl"
                    />

                    <BrowserFrame
                      domain={meta.domain}
                      src={meta.desktopImage}
                      alt={item.projectTitle}
                      sizes="(min-width: 1024px) 640px, 100vw"
                    />

                    <PhoneFrame
                      src={meta.mobileImage}
                      position={meta.mobilePosition}
                      sizes="(min-width: 1024px) 20vw, 30vw"
                      className={cn(
                        "absolute bottom-0 w-[28%] min-w-24 rounded-[1.1rem] border-4 shadow-2xl sm:rounded-3xl",
                        reversed ? "left-3 sm:-left-4" : "right-3 sm:-right-4"
                      )}
                    />
                  </div>

                  <div
                    className={cn(
                      "flex flex-col items-start gap-4 text-left lg:col-span-5",
                      reversed && "lg:order-1"
                    )}
                  >
                    <Badge className="border-gold/50 bg-gold/20 text-foreground">
                      {item.tag}
                    </Badge>
                    <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                      {item.projectTitle}
                    </h3>
                    <p className="text-muted-foreground">
                      {item.projectDescription}
                    </p>

                    <ul className="flex flex-col gap-2.5 text-sm">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      size="lg"
                      variant="outline"
                      className="mt-2 h-10 px-4"
                      nativeButton={false}
                      render={
                        <a
                          href={meta.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      {tShowcase("cta")}
                      <ExternalLink data-icon="inline-end" />
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Intro: who you'll work with */}
      <section className="bg-background px-4 py-20 sm:py-24">
        <div className="reveal mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[auto_1fr] md:gap-16">
          <div className="relative mx-auto w-56 sm:w-64">
            <div
              aria-hidden="true"
              className="absolute -inset-3 translate-x-3 translate-y-3 rounded-3xl bg-gold/30"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/images/Tomas_studio_prg.JPG"
                alt={tIntro("photoAlt")}
                fill
                sizes="(min-width: 640px) 256px, 224px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col items-start gap-4">
            <Badge variant="secondary">{tIntro("eyebrow")}</Badge>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {tIntro("title")}
            </h2>
            <p className="text-muted-foreground sm:text-lg">
              {tIntro("body")}
            </p>
            <ul className="flex flex-col gap-2.5">
              {introPoints.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <Check className="mt-1 size-4 shrink-0 text-primary" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="link"
              className="h-auto px-0 text-base"
              nativeButton={false}
              render={<Link href="/about" />}
            >
              {tIntro("cta")}
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-background px-4 pt-4 pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-xl text-center">
            <Badge variant="secondary">{tProcess("eyebrow")}</Badge>

            <h2 className="mt-6 text-3xl font-semibold tracking-tight">
              {tProcess("title")}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {tProcess("subtitle")}
            </p>
          </div>

          <ol className="reveal relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:before:absolute lg:before:top-6 lg:before:right-[12.5%] lg:before:left-[12.5%] lg:before:h-0.5 lg:before:bg-linear-to-r lg:before:from-primary/10 lg:before:via-primary/40 lg:before:to-primary/10">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="relative flex flex-col items-center gap-3 text-center"
              >
                <div className="flex size-12 items-center justify-center rounded-full border border-primary/25 bg-background shadow-sm ring-4 ring-background">
                  <span className="text-base font-semibold text-primary">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-lg font-medium">{step.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Packages */}
      <section
        id="packages"
        className="relative overflow-hidden bg-[linear-gradient(to_bottom,var(--background)_0,var(--background)_160px,#d8d2ea_160px,#d8d2ea_100%)] px-4 pt-32 pb-28 sm:bg-[linear-gradient(to_bottom,var(--background)_0,var(--background)_192px,#d8d2ea_192px,#d8d2ea_100%)] sm:pt-36 sm:pb-32"
      >
        <WaveBackground />

        <div className="relative mx-auto max-w-6xl">
          <div className="reveal mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight">
              {tPackages("title")}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {tPackages("subtitle")}
            </p>
          </div>

          <div className="reveal mt-12 grid gap-6 md:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className="relative transition-transform duration-300 hover:-translate-y-1.5"
              >
                {tier.badge && (
                  <Badge className="absolute -top-3 left-1/2 z-10 -translate-x-1/2">
                    {tier.badge}
                  </Badge>
                )}

                <Card
                  className={cn(
                    "flex h-full flex-col transition-shadow duration-300 hover:shadow-xl",
                    tier.badge && "shadow-lg ring-2 ring-primary"
                  )}
                >
                  <CardHeader>
                    <CardTitle className="text-lg">{tier.name}</CardTitle>
                    <CardDescription>{tier.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col gap-4">
                    <p className="text-2xl font-bold tracking-tight text-foreground">
                      {formatTierPrice(tier)}
                    </p>

                    <ul className="flex flex-1 flex-col gap-2.5 text-sm">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className="mt-2 w-full"
                      variant={tier.badge ? "default" : "outline"}
                      nativeButton={false}
                      render={<Link href="/contact" />}
                    >
                      {tier.cta}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative bg-navy px-4 py-20 sm:py-24">
        <NavyWave className="bottom-full" />
        <NavyWave className="top-full rotate-180" />

        <div className="mx-auto max-w-3xl">
          <div className="reveal text-center">
            <Badge className="border-gold/40 bg-gold/15 text-gold">
              {tTestimonials("eyebrow")}
            </Badge>
            <h2 className="mt-6 text-3xl font-semibold tracking-tight text-lavender">
              {tTestimonials("title")}
            </h2>
          </div>

          <div className="mt-10 flex flex-col gap-12">
            {testimonials.map((testimonial, index) => (
              <figure
                key={index}
                className="reveal flex flex-col items-center gap-6 text-center"
              >
                <Quote className="size-10 text-gold" />
                <blockquote className="text-xl leading-relaxed text-balance text-lavender sm:text-2xl">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/20 font-medium text-gold">
                    {getInitials(testimonial.name)}
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-lavender">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-violet">{testimonial.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background px-4 pt-28 sm:pt-32">
        <div className="mx-auto max-w-3xl">
          <div className="reveal text-center">
            <Badge variant="secondary">{tFaq("eyebrow")}</Badge>
            <h2 className="mt-6 text-3xl font-semibold tracking-tight">
              {tFaq("title")}
            </h2>
          </div>

          <div className="reveal mt-10 flex flex-col gap-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-border bg-card px-5 transition-shadow open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <Plus className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="pb-5 text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section data-cta-hang className="relative z-10 mt-16 px-4 sm:mt-20">
        <div className="relative mx-auto flex min-h-[22rem] max-w-5xl sm:min-h-[18rem] translate-y-1/2 flex-col justify-center overflow-hidden rounded-3xl border border-white/60 bg-[linear-gradient(135deg,rgba(255,246,214,0.72)_0%,rgba(244,214,120,0.62)_55%,rgba(139,92,246,0.7)_100%)] p-10 text-center shadow-[0_20px_50px_-20px_rgba(229,185,60,0.5),inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-1px_0_rgba(255,255,255,0.25)] backdrop-blur-2xl backdrop-saturate-150 sm:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-16 size-72 rounded-full bg-gold/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-24 size-80 rounded-full bg-[#8b5cf6]/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-white/50 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -bottom-10 left-1/3 w-24 rotate-12 bg-linear-to-r from-transparent via-white/25 to-transparent blur-md"
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-4">
            <h2 className="text-3xl font-semibold tracking-tight text-navy text-balance sm:text-4xl">
              {tCta("title")}
            </h2>
            <p className="text-navy/80 sm:text-lg">{tCta("subtitle")}</p>
            <Button
              size="lg"
              className="mt-3 h-12 bg-navy px-6 text-base text-lavender hover:bg-navy/90"
              nativeButton={false}
              render={<Link href="/contact" />}
            >
              {t("primaryCta")}
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
