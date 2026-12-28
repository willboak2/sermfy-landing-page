import { newTab } from "@/lib/links";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/marketing/Reveal";
import { BrowserFrame, LaptopFrame, PhoneFrame, Shot } from "@/components/site/Frames";
import { ProductTile } from "@/components/site/SiteHeader";
import { CHURCHES, LINKS, LOGOS_APPROVED, MEMBERS_APP_HIDDEN, PRODUCTS, TESTIMONIALS, UPCOMING, type Product } from "@/lib/site";

const byslug = (s: Product["slug"]) => PRODUCTS.find((p) => p.slug === s)!;

/**
 * The homepage opens straight on the products (owner brief 2026-12-04): a small label, then one
 * panel per product with its real screenshot. Sermfy CMS always leads. Every panel is a link to
 * the product's page; the products still on the way are shown as "Coming soon" with no link.
 */
export function ProductCatalogue() {
  return (
    <section id="products" className="scroll-mt-16 bg-mist">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 md:px-8 md:pb-32 md:pt-14">
        <p className="animate-rise text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
          Our Products
        </p>
        <h1 className="sr-only">Sermfy products</h1>

        <div className="mt-5 grid gap-6 md:mt-6 md:gap-5 lg:grid-cols-12">
          <div className="animate-rise lg:col-span-12" style={{ animationDelay: "60ms" }}>
            <CmsPanel product={byslug("cms")} />
          </div>
          {SHOWN_PHONE_APPS.map((a, i) => (
            <Reveal key={a.id} delay={i * 80} className={SHOWN_PHONE_APPS.length === 1 ? "lg:col-span-12" : "lg:col-span-6"}>
              <PhoneAppPanel app={a} wide={SHOWN_PHONE_APPS.length === 1} />
            </Reveal>
          ))}
          <Reveal className="lg:col-span-12">
            <PresenterPanel product={byslug("presenter")} />
          </Reveal>
          <Reveal className="lg:col-span-12">
            <StreamPanel product={byslug("stream")} />
          </Reveal>
          {UPCOMING.map((u, i) => (
            <Reveal key={u.id} delay={i * 80} className={UPCOMING.length === 1 ? "lg:col-span-12" : "lg:col-span-6"}>
              <UpcomingPanel item={u} />
            </Reveal>
          ))}
          <Reveal className="lg:col-span-12">
            <GoPanel product={byslug("go")} />
          </Reveal>
          <Reveal className="lg:col-span-12">
            <StreamPanel product={byslug("ladle")} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function panelClass(dark: boolean) {
  return `group relative block h-full overflow-hidden rounded-[28px] border transition-[border-color,box-shadow] duration-500 ease-out hover:shadow-[0_40px_90px_-50px_rgb(13_17_23/0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sermfy-green ${
    dark
      ? "border-white/[0.06] bg-charcoal text-on-dark hover:border-white/[0.16]"
      : "border-black/[0.06] bg-white text-ink hover:border-black/[0.14]"
  }`;
}

/** The screenshot's hover: a small lift, slower than the border so it feels weighted. */
const LIFT = "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5";

function PanelText({ product, dark = false, className = "" }: { product: Product; dark?: boolean; className?: string }) {
  return (
    <div className={className}>
      <ProductTile product={product} small />
      <p
        className={`mt-4 text-xs font-semibold uppercase tracking-[0.12em] md:mt-6 md:text-[13px] ${dark ? "" : "text-ink-soft"}`}
        style={{ color: dark ? product.accent : undefined }}
      >
        {product.category}
      </p>
      <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] md:mt-2 md:text-4xl">{product.name}</h2>
      <p className={`mt-2.5 max-w-md md:mt-4 text-pretty text-[15px] leading-relaxed md:text-base ${dark ? "text-on-dark-soft" : "text-ink-soft"}`}>
        {product.short}
      </p>
      <ExploreProduct dark={dark} />
    </div>
  );
}

function ExploreProduct({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`mt-4 inline-flex items-center gap-2 text-[15px] font-medium md:mt-7 ${dark ? "text-white" : "text-ink"}`}>
      Explore Product
      <span
        aria-hidden
        className={`flex size-7 items-center justify-center rounded-full transition-colors duration-300 ${
          dark ? "bg-white/10 group-hover:bg-white group-hover:text-ink" : "bg-black/[0.05] group-hover:bg-sermfy-green group-hover:text-white"
        }`}
      >
        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </span>
  );
}

/** CMS: text on the left, the dashboard running off the right and bottom edges. */
function CmsPanel({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className={panelClass(false)}>
      <div className="grid items-center lg:grid-cols-12">
        <PanelText product={product} className="p-6 md:p-12 lg:col-span-4 lg:py-16 lg:pr-4" />
        <div className="h-48 overflow-hidden pl-6 sm:h-auto sm:overflow-visible md:pl-12 lg:col-span-8 lg:pl-0 lg:pt-14">
          <div className={`-mb-6 w-[118%] md:-mb-10 lg:w-[112%] ${LIFT}`}>
            <BrowserFrame url="cms.sermfy.com">
              <Shot screen={product.hero} mark={product.mark.src} sizes="(min-width: 1024px) 900px, 110vw" preload />
            </BrowserFrame>
          </div>
        </div>
      </div>
    </Link>
  );
}

/** Presenter: the laptop on a tint of Presenter's own blue, text on the right. */
function PresenterPanel({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className={panelClass(false)}>
      <div className="grid items-center lg:grid-cols-12">
        <PanelText product={product} className="p-6 md:p-12 lg:order-last lg:col-span-4 lg:py-16 lg:pl-4" />
        <div className="m-2 rounded-[20px] bg-presenter/[0.07] px-4 pb-5 pt-6 md:m-4 md:px-14 md:pb-12 md:pt-16 lg:col-span-8">
          <div className={LIFT}>
            <LaptopFrame>
              <Shot screen={product.hero} mark={product.mark.src} sizes="(min-width: 1024px) 720px, 100vw" />
            </LaptopFrame>
          </div>
        </div>
      </div>
    </Link>
  );
}

/** Stream and Ladle: dark, text across the top, the whole production window large underneath. */
function StreamPanel({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className={panelClass(true)}>
      <div className="grid gap-x-12 p-6 pb-0 md:grid-cols-2 md:p-12 md:pb-0">
        <div>
          <ProductTile product={product} small />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] md:mt-6 md:text-[13px]" style={{ color: product.accent }}>
            {product.category}
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] md:mt-2 md:text-4xl">{product.name}</h2>
        </div>
        <div className="md:self-end">
          <p className="mt-2.5 max-w-md text-pretty text-[15px] leading-relaxed text-on-dark-soft md:mt-0 md:text-base">
            {product.short}
          </p>
          <ExploreProduct dark />
        </div>
      </div>
      <div className="px-4 pt-6 md:px-12 md:pt-12">
        <div className={`-mb-4 overflow-hidden rounded-t-xl border border-b-0 border-white/10 md:-mb-6 ${LIFT}`}>
          <Shot screen={product.hero} mark={product.mark.src} sizes="(min-width: 1280px) 1180px, 100vw" dark />
        </div>
      </div>
    </Link>
  );
}

/** Go: dark, the website with the phone in front of it, text on the left. */
function GoPanel({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className={panelClass(true)}>
      <div className="grid items-center lg:grid-cols-12">
        <PanelText product={product} dark className="p-6 md:p-12 lg:col-span-4 lg:py-16 lg:pr-4" />
        <div className="px-4 pb-5 md:px-12 md:pb-12 lg:col-span-8 lg:py-12 lg:pl-0">
          <div className={`relative pb-6 ${LIFT}`}>
            <div className="w-[88%]">
              <BrowserFrame url="go.sermfy.com" dark>
                <Shot screen={product.hero} mark={product.mark.onDark} sizes="(min-width: 1024px) 720px, 90vw" dark />
              </BrowserFrame>
            </div>
            <div className="absolute bottom-0 right-0 w-[26%] min-w-[92px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2">
              <PhoneFrame>
                <Shot screen="goPhoneHome" mark={product.mark.onDark} sizes="240px" dark />
              </PhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

/** Sermfy CMS's two phone apps, each on the Apps page. Real screenshots from the apps. */
const PHONE_APPS = [
  {
    id: "sermfy-admin",
    name: "Sermfy Admin",
    category: "Mobile app for church staff",
    summary: "Membership, groups, attendance and finance on mobile.",
    icon: "/brand/admin-icon.png",
    screen: "adminApp",
    screenBg: "#3388f2",
    dark: false,
  },
  {
    id: "sermfy-members",
    name: "Sermfy Members",
    category: "Mobile app for church members",
    summary: "Attendance check-in, church updates and giving.",
    icon: "/brand/member-icon.png",
    screen: "memberPortal",
    screenBg: "#2448a6",
    dark: true,
  },
] as const;

/** The phone apps the site shows: Sermfy Members is left out while MEMBERS_APP_HIDDEN is true. */
const SHOWN_PHONE_APPS = PHONE_APPS.filter((a) => !(MEMBERS_APP_HIDDEN && a.id === "sermfy-members"));

/** A phone app: text on the left, the phone rising from the bottom edge on the right. */
function PhoneAppPanel({ app, wide = false }: { app: (typeof PHONE_APPS)[number]; wide?: boolean }) {
  return (
    <Link href={`/apps#${app.id}`} className={panelClass(app.dark)}>
      {/* On its own the panel is full width, so the phone takes a smaller share to stay the same size. */}
      <div className={`grid h-full sm:grid-cols-[1fr_34%] sm:gap-6 ${wide ? "lg:grid-cols-[1fr_18%]" : ""}`}>
        <div className="flex flex-col p-6 sm:pr-0 md:p-12 md:pr-0">
          <Image src={app.icon} alt="" width={88} height={88} className="size-11 rounded-xl" />
          <p
            className={`mt-4 text-xs font-semibold uppercase tracking-[0.12em] md:mt-6 md:text-[13px] ${app.dark ? "text-on-dark-soft" : "text-ink-soft"}`}
          >
            {app.category}
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] md:mt-2 md:text-4xl">{app.name}</h2>
          <p className={`mt-2.5 text-pretty md:mt-4 text-[15px] leading-relaxed md:text-base ${app.dark ? "text-on-dark-soft" : "text-ink-soft"}`}>
            {app.summary}
          </p>
          <span className={`mt-auto inline-flex items-center gap-2 pt-4 text-[15px] md:pt-7 font-medium ${app.dark ? "text-white" : "text-ink"}`}>
            Explore App
            <span
              aria-hidden
              className={`flex size-7 items-center justify-center rounded-full transition-colors duration-300 ${
                app.dark ? "bg-white/10 group-hover:bg-white group-hover:text-ink" : "bg-black/[0.05] group-hover:bg-sermfy-green group-hover:text-white"
              }`}
            >
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </span>
        </div>
        <div className="relative h-52 sm:h-auto sm:pr-6 sm:pt-10 md:pr-12 md:pt-12">
          <div className={`absolute inset-x-0 top-0 mx-auto w-[52%] max-w-[220px] sm:top-10 sm:w-auto sm:max-w-none sm:pr-6 md:top-12 md:pr-12 ${LIFT}`}>
            <PhoneFrame screenBg={app.screenBg}>
              <Shot screen={app.screen} sizes="260px" dark={app.dark} />
            </PhoneFrame>
          </div>
        </div>
      </div>
    </Link>
  );
}

/** A product on the way: name, what it is and "Coming soon". No link and no screenshot yet. */
function UpcomingPanel({ item }: { item: (typeof UPCOMING)[number] }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-6 md:min-h-[300px] md:p-12">
      <div className="flex items-start justify-between gap-4">
        {item.mark ? (
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-warm ring-1 ring-black/5">
            <Image src={item.mark.src} alt="" width={item.mark.width} height={item.mark.height} className="h-6 w-auto" />
          </span>
        ) : (
          <span />
        )}
        <span className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-ink-soft">Coming soon</span>
      </div>
      <div className="mt-auto pt-6 md:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft md:text-[13px]">{item.category}</p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] md:mt-2 md:text-4xl">{item.name}</h2>
        <p className="mt-2.5 max-w-sm md:mt-4 text-pretty text-[15px] leading-relaxed text-ink-soft md:text-base">{item.summary}</p>
      </div>
    </div>
  );
}

export function ChurchLogos() {
  // Hidden on the live site until the owner confirms permission and supplies the files.
  if (!LOGOS_APPROVED && process.env.NODE_ENV === "production") return null;
  return (
    <section className="border-t border-line bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <h2 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">Churches using Sermfy CMS</h2>
        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-2 items-center gap-x-8 gap-y-10 md:grid-cols-4">
          {CHURCHES.map((c) => (
            <li key={c.name} className="flex h-28 items-center justify-center">
              {c.logo ? (
                <Image src={c.logo} alt={c.name} width={c.width} height={c.height} className="max-h-28 w-auto object-contain" />
              ) : (
                <span className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-xs text-ink-soft">
                  {c.name}
                  <br />
                  logo needed
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The app icons, in the order the home page shows them. href points at the app's card (or its group, first in it) on /apps. */
const ALL_APP_ICONS: { src: string; label: string; href: string; tile?: string; full?: boolean }[] = [
  { src: "/brand/sermfy-mark.png", label: "CMS", href: "#web", tile: "bg-white" },
  { src: "/brand/admin-icon.png", label: "Admin", href: "#sermfy-admin", full: true },
  { src: "/brand/member-icon.png", label: "Member", href: "#sermfy-members", full: true },
  { src: "/brand/go-icon.png", label: "Go", href: "#sermfy-go", full: true },
  { src: "/brand/stream-mark.png", label: "Stream", href: "#desktop", tile: "bg-charcoal" },
  { src: "/brand/presenter-mark.png", label: "Presenter", href: "#sermfy-presenter", tile: "bg-white" },
  { src: "/brand/remote-icon.png", label: "Remote", href: "#sermfy-remote", full: true },
  { src: "/brand/camera-icon.png", label: "Camera", href: "#sermfy-camera", full: true },
  { src: "/brand/ladle-icon.png", label: "Ladle", href: "#ladle", full: true },
];

const APP_ICONS = ALL_APP_ICONS.filter((a) => !(MEMBERS_APP_HIDDEN && a.label === "Member"));

/** Icon grid of every app. With linked, each icon jumps to its card on the Apps page. */
export function AppIconGrid({ linked = false }: { linked?: boolean }) {
  return (
    <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4 sm:gap-6">
      {APP_ICONS.map((a) => {
        const inner = (
          <>
            <span
              className={`flex aspect-square w-full max-w-[72px] items-center sm:max-w-[120px] justify-center overflow-hidden rounded-[22%] shadow-sm ring-1 ring-black/5 ${a.tile ?? ""}`}
            >
              <Image
                src={a.src}
                alt=""
                width={256}
                height={256}
                className={a.full ? "size-full object-cover" : "h-[45%] w-auto"}
              />
            </span>
            <span className="text-sm text-ink-soft">{a.label}</span>
          </>
        );
        return (
          <li key={a.label}>
            {linked ? (
              <a href={a.href} className="flex flex-col items-center gap-3">
                {inner}
              </a>
            ) : (
              <div className="flex flex-col items-center gap-3">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** How the products connect. Each line is something the apps do today. */
const CONNECTIONS = [
  {
    title: "Sermfy CMS on mobile",
    text: MEMBERS_APP_HIDDEN
      ? "Church staff work from the Sermfy Admin app on their phones."
      : "Church staff work from the Sermfy Admin app, and members use the Sermfy Members app.",
  },
  {
    title: "Presenter and Stream integration",
    text: "Sermfy Presenter sends scripture, lyrics and lower thirds to Sermfy Stream over NDI.",
  },
  {
    title: "Mobile cameras and remote control",
    text: "Sermfy Camera turns an Android phone into a wireless camera for Sermfy Stream, and Sermfy Remote controls Stream and Presenter.",
  },
  {
    title: "Publishing to Sermfy Go",
    text: "Creator Studio publishes sermons and podcasts to Sermfy Go, available on the web and on Android.",
  },
];

export function Ecosystem() {
  return (
    <section className="border-t border-black/[0.06] bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 md:px-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <SectionLabel>The Sermfy ecosystem</SectionLabel>
          <h2 className="mt-4 max-w-md text-balance text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            An integrated suite of products.
          </h2>
          <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-ink-soft">
            Sermfy builds software for churches, ministries and organisations, available on the web, on
            mobile devices and on desktop computers.
          </p>
          <ul className="mt-9 flex flex-wrap gap-2.5">
            {APP_ICONS.map((a) => (
              <li key={a.label}>
                <span
                  title={a.label}
                  className={`flex size-11 items-center justify-center overflow-hidden rounded-[22%] ring-1 ring-black/5 ${a.tile ?? ""}`}
                >
                  <Image src={a.src} alt={a.label} width={88} height={88} className={a.full ? "size-full object-cover" : "h-[45%] w-auto"} />
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/apps" className="rounded-full bg-ink px-6 py-2.5 text-[15px] font-medium text-white transition-opacity hover:opacity-90">
              See all apps
            </Link>
            <Link href="/about" className="group inline-flex items-center gap-1 text-[15px] font-medium">
              More about Sermfy
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={80} className="lg:col-span-7">
          <ul className="divide-y divide-black/[0.06] border-y border-black/[0.06]">
            {CONNECTIONS.map((c, i) => (
              <li key={c.title} className="grid gap-2 py-7 sm:grid-cols-[3rem_1fr] md:py-8">
                <span className="text-sm font-medium tabular-nums text-sermfy-green">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-ink-soft">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

const REASONS = [
  {
    title: "Designed for church operations",
    text: "Branches, services, follow-up teams, tithes and offerings are built into Sermfy CMS.",
  },
  {
    title: "Reliable without internet access",
    text: "Bible lookup in Sermfy Presenter works offline, and the Admin app records attendance without a connection.",
  },
  {
    title: "Direct communication",
    text: "SMS with your own sender ID, announcements, automated messages and follow-up for absent members.",
  },
  {
    title: "Available on every platform",
    text: "Sermfy CMS on the web, mobile apps on Android, and Sermfy Stream and Sermfy Presenter on Windows and Mac.",
  },
];

export function WhySermfy() {
  return (
    <section className="bg-mist py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <SectionLabel>Why Sermfy</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-balance text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            Software designed for the way churches operate.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={i * 60}>
              <div className="border-t border-black/10 pt-6">
                <h3 className="text-lg font-semibold tracking-tight">{r.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Real words from real customers only. Hidden on the live site while TESTIMONIALS is empty; in
 * development a dashed box marks where the stories will go.
 */
export function CustomerStories() {
  if (TESTIMONIALS.length === 0 && process.env.NODE_ENV === "production") return null;
  return (
    <section className="border-t border-black/[0.06] bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <SectionLabel>Customer stories</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-balance text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
            What our customers say.
          </h2>
        </Reveal>
        {TESTIMONIALS.length === 0 ? (
          <p className="mt-12 rounded-2xl border border-dashed border-black/15 px-6 py-12 text-center text-sm text-ink-soft">
            Customer stories go here once customers agree to be quoted (lib/site.ts TESTIMONIALS). Hidden on the
            live site until then.
          </p>
        ) : (
          <div className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 60} className="h-full">
                <figure className="flex h-full flex-col rounded-[28px] border border-black/[0.06] bg-mist p-8 md:p-10">
                  <blockquote className="text-pretty text-lg leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-auto pt-8 text-sm">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="text-ink-soft">
                      {t.role}, {t.organisation}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="bg-mist pb-24 pt-4 md:pb-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <div className="rounded-[28px] bg-ink px-8 py-16 text-center text-white md:px-12 md:py-24">
            <h2 className="mx-auto max-w-2xl text-balance text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
              Get started with Sermfy CMS.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-on-dark-soft">
              Create an account for your church, then add the applications your team requires.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={LINKS.cmsSignUp}
                {...newTab(LINKS.cmsSignUp)}
                className="rounded-full bg-sermfy-green px-7 py-3 text-[15px] font-medium text-white transition-colors hover:bg-sermfy-green-dark"
              >
                Create an account
              </a>
              <Link
                href="/support"
                className="group inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-[15px] font-medium text-white"
              >
                Contact us
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
      {children}
    </p>
  );
}
