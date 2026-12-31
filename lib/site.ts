/**
 * Everything the website says about Sermfy lives here, so it can be checked in one place.
 *
 * Rules (from the sermfy.com brief):
 * - Features are only what the software does today (checked in each product's code, 2026-11-09).
 * - Links are only addresses that were checked and answer (2026-11-10).
 * - Screenshots are only real captures. A screen whose `src` is null is not captured yet: the site
 *   shows the product mark in its place, and docs/website-assets.md lists it as missing.
 */

export const LINKS = {
  cmsSignIn: "https://cms.sermfy.com/auth/login",
  cmsSignUp: "https://cms.sermfy.com/auth/signup",
  studioStream: "https://studio.sermfy.com/stream",
  studioPresenter: "https://studio.sermfy.com/presenter",
  downloads: "https://studio.sermfy.com/downloads",
  go: "https://go.sermfy.com",
  creator: "https://creator.sermfy.com",
  members: "https://members.sermfy.com",
  /**
   * Every download goes through Studio's /download/<app> link, which counts it (Studio staff area >
   * Downloads) and sends the person on to the file in Cloudflare R2 (Members: the Neon bucket for now).
   */
  membersAndroid: "https://studio.sermfy.com/download/members",
  adminAndroid: "https://studio.sermfy.com/download/admin",
  goAndroid: "https://studio.sermfy.com/download/go",
  remoteAndroid: "https://studio.sermfy.com/download/remote",
  remotePrivacy: "/privacy/sermfy-remote",
  cameraAndroid: "https://studio.sermfy.com/download/camera",
  cameraPrivacy: "/privacy/sermfy-camera",
  presenterWindows: "https://studio.sermfy.com/download/presenter",
  /** Ladle Data Recovery. Free to download and scan; recovering is paid inside the app (Studio /ladle/unlock). */
  ladleWindows: "https://studio.sermfy.com/download/ladle",
  help: "https://help.sermfy.com",
  email: "mailto:support@mail.sermfy.com",
  phone: "tel:+233506698846",
  whatsapp: "https://wa.me/233506698846",
} as const;

/** Sermfy's phone and WhatsApp number (owner, 2026-12-19). `display` is how the site writes it. */
export const CONTACT_PHONE = { display: "+233 50 669 8846", e164: "+233506698846" } as const;

/**
 * The Sermfy Members app is hidden on the site for now (owner, 2026-12-19: "hide it"). Its card,
 * panel and icon stay in the code: set this to false to show them again.
 */
export const MEMBERS_APP_HIDDEN = true;

export const SOCIAL = [
  { label: "YouTube", href: "https://www.youtube.com/@sermfy" },
  { label: "Facebook", href: "https://www.facebook.com/sermfy" },
  { label: "Instagram", href: "https://www.instagram.com/sermfy" },
] as const;

export type Screen = {
  /** Path under /public, or null while the real screenshot hasn't been captured. */
  src: string | null;
  alt: string;
  width: number;
  height: number;
};

export const SCREENS = {
  cmsDashboard: { src: "/screens/cms-dashboard.webp", alt: "Sermfy CMS dashboard", width: 2560, height: 1600 },
  cmsMembers: { src: "/screens/cms-members.webp", alt: "Members list", width: 2560, height: 1600 },
  cmsReports: { src: "/screens/cms-finance.webp", alt: "Finance overview with income by month", width: 2560, height: 1600 },
  cmsFollowUp: { src: "/screens/cms-follow-up.webp", alt: "Follow-up overview", width: 2560, height: 1600 },
  cmsAttendance: { src: "/screens/cms-attendance.webp", alt: "Attendance history across branches", width: 2560, height: 1600 },
  streamProduction: {
    src: "/screens/stream-production.webp",
    alt: "Sermfy Stream: Preview, Live Output, the inputs and the audio mixer",
    width: 1918,
    height: 1034,
  },
  streamMultiview: { src: null, alt: "Sermfy Stream multiview", width: 1440, height: 900 },
  presenterScripture: {
    src: "/screens/presenter-scripture.webp",
    alt: "Sermfy Presenter with Genesis 1:1 on the live output",
    width: 1400,
    height: 900,
  },
  presenterLyrics: {
    src: "/screens/presenter-lyrics.webp",
    alt: "Sermfy Presenter song library",
    width: 1400,
    height: 900,
  },
  presenterSlides: {
    src: "/screens/presenter-slides.webp",
    alt: "Sermfy Presenter slides",
    width: 1400,
    height: 900,
  },
  presenterOutput: {
    src: "/screens/presenter-output.webp",
    alt: "Scripture on the screen in the room",
    width: 321,
    height: 179,
  },
  goWebHome: {
    src: "/screens/go-web-home.webp",
    alt: "Sermfy Go home on the web",
    width: 2560,
    height: 1600,
  },
  goPhoneHome: {
    src: "/screens/go-phone-home.webp",
    alt: "Sermfy Go home on a phone: podcasts and sermons from different ministries",
    width: 1170,
    height: 2532,
  },
  creatorStudio: { src: null, alt: "Sermfy Creator Studio", width: 1440, height: 900 },
  remoteHome: {
    src: "/screens/remote-phone-home.webp",
    alt: "Sermfy Remote on a phone: Stream Remote, Presenter Remote and Lyrics Sender",
    width: 1080,
    height: 2400,
  },
  cameraOnAir: {
    src: "/screens/camera-phone-on-air.webp",
    alt: "Sermfy Camera on a phone held sideways, filming a church service, with the ON AIR tally and Sermfy Stream's link readout",
    width: 1600,
    height: 720,
  },
  ladleResults: {
    src: "/screens/ladle-results.webp",
    alt: "Ladle Data Recovery: deleted photos found on a memory card, with a preview of one of them",
    width: 1920,
    height: 1230,
  },
  memberPortal: {
    src: "/screens/member-phone-home.webp",
    alt: "Sermfy Members on a phone: check in with a QR code and the Church Feed",
    width: 1080,
    height: 2104,
  },
  adminApp: {
    src: "/screens/admin-phone-finance.webp",
    alt: "Sermfy Admin on a phone: the Finance Overview",
    width: 1080,
    height: 2122,
  },
} satisfies Record<string, Screen>;

export type ProductSlug = "cms" | "stream" | "presenter" | "go" | "ladle";

export type Product = {
  slug: ProductSlug;
  name: string;
  /** What kind of software it is, shown above the name in the homepage catalogue. */
  category: string;
  /** A few words under the name on the homepage catalogue card. */
  short: string;
  /** One line for menus and the product grid. */
  summary: string;
  headline: string;
  intro: string;
  mark: { src: string; width: number; height: number; onDark?: string };
  /** Accent colour taken from the product itself. */
  accent: string;
  theme: "light" | "dark";
  /** Three to five features for the homepage. */
  highlights: string[];
  /** The full list for the product page, in groups. */
  features: { title: string; items: string[] }[];
  hero: keyof typeof SCREENS;
  gallery: (keyof typeof SCREENS)[];
  frame: "browser" | "monitor" | "laptop";
  platforms: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export const PRODUCTS: Product[] = [
  {
    slug: "cms",
    category: "Church Management System",
    short: "Membership, attendance, finance and reporting in one platform.",
    name: "Sermfy CMS",
    summary: "Church management for members, attendance, finance and more.",
    headline: "Run the whole church from one place.",
    intro:
      "Members, attendance, giving, groups, follow-up and reports, for one church or many branches.",
    mark: { src: "/brand/sermfy-mark.png", width: 238, height: 240, onDark: "/brand/sermfy-mark-white.png" },
    accent: "#3687f3",
    theme: "light",
    highlights: [
      "Members, families, visitors and children",
      "Attendance with check-in, QR codes and kiosk mode",
      "Tithes, offerings, dues, expenses and online giving",
      "SMS messages, announcements and follow-up",
      "Reports for every branch",
    ],
    features: [
      {
        title: "People",
        items: [
          "Members, families and visitors",
          "Children ministry with classes and teachers",
          "Church leadership and personal titles",
          "Baptism certificates and membership cards",
        ],
      },
      {
        title: "Attendance and events",
        items: [
          "Check-in, headcount and attendance history",
          "QR code check-in and kiosk mode",
          "Event calendar, services and life events",
        ],
      },
      {
        title: "Finance",
        items: [
          "Tithes, offerings and group offerings",
          "Dues, funds, expenses and salaries",
          "Online giving",
        ],
      },
      {
        title: "Communication and care",
        items: [
          "SMS broadcasts with your own sender ID",
          "Announcements and automatic messages",
          "Follow-up for absent members, with a follow-up team",
        ],
      },
      {
        title: "Groups",
        items: ["Group meetings and attendance", "Group contributions and expenses"],
      },
      {
        title: "Reports and branches",
        items: [
          "Attendance, finance and member reports",
          "Branch reports and report templates",
          "Many branches under one church, with roles for each person",
        ],
      },
    ],
    hero: "cmsDashboard",
    gallery: ["cmsMembers", "cmsAttendance", "cmsReports", "cmsFollowUp"],
    frame: "browser",
    platforms: "Web, on any computer or phone",
    primary: { label: "Sign in", href: LINKS.cmsSignIn },
    secondary: { label: "Create an account", href: LINKS.cmsSignUp },
  },
  {
    slug: "stream",
    category: "Live Production and Streaming",
    short: "Live video production and multi-platform streaming.",
    name: "Sermfy Stream",
    summary: "Live video production and streaming for services and events.",
    headline: "Produce live. Stream everywhere.",
    intro:
      "Switch cameras, add titles, mix sound and go live on several platforms at once, from one computer.",
    mark: { src: "/brand/stream-mark.png", width: 341, height: 343 },
    accent: "#a66dfb",
    theme: "dark",
    highlights: [
      "Cameras, capture cards, screens, media and NDI",
      "Preview and Program with transitions",
      "Titles and lower thirds from templates",
      "Stream to several platforms at once",
      "Record the Program and each camera",
    ],
    features: [
      {
        title: "Inputs",
        items: [
          "Cameras and capture cards",
          "Screen and window capture",
          "Video and picture files",
          "NDI in and out",
        ],
      },
      {
        title: "Production",
        items: [
          "Preview and Program with transitions",
          "Layers, titles and lower thirds with templates",
          "Colour correction, LUTs and chroma key",
          "Multiview and a second screen output",
        ],
      },
      {
        title: "Going live",
        items: [
          "Stream to several platforms at the same time",
          "Sign in to YouTube and Facebook from the app",
          "Record the Program and each camera",
        ],
      },
      {
        title: "Sound and control",
        items: [
          "Audio mixer",
          "Keyboard shortcuts and gamepad",
          "Phone remote and Bitfocus Companion",
        ],
      },
    ],
    hero: "streamProduction",
    gallery: ["streamMultiview"],
    frame: "monitor",
    platforms: "Windows and Mac",
    primary: { label: "Download", href: LINKS.downloads },
    secondary: { label: "Plans and accounts", href: LINKS.studioStream },
  },
  {
    slug: "presenter",
    category: "Presentation and Scripture Projection",
    short: "Scripture, lyrics and slides for any screen.",
    name: "Sermfy Presenter",
    summary: "Lyrics, scripture and slides on the big screen.",
    headline: "Scripture, songs and slides on any screen.",
    intro:
      "Plan the running order, find any verse in seconds and send lyrics, slides and media to the screen in the room.",
    mark: {
      src: "/brand/presenter-mark.png",
      width: 316,
      height: 260,
      onDark: "/brand/presenter-mark-white.png",
    },
    accent: "#00aeff",
    theme: "light",
    highlights: [
      "Bible lookup that works without internet",
      "Song library with sections and CCLI details",
      "Running order for the whole programme",
      "Backgrounds, media and lower thirds",
      "Screen output to a projector or TV, and NDI",
    ],
    features: [
      {
        title: "Scripture",
        items: [
          "Find a verse by reference or by words",
          "Many translations, including Twi and Hausa",
          "Works without internet",
        ],
      },
      {
        title: "Songs",
        items: ["Song library with verses, choruses and bridges", "CCLI details for each song", "Import songs"],
      },
      {
        title: "Planning",
        items: ["Running order with times", "Slides, media and timers", "Preview before anything goes live"],
      },
      {
        title: "Output",
        items: ["Output to a projector, TV or second screen", "Backgrounds and lower thirds", "NDI out to your video system"],
      },
    ],
    hero: "presenterScripture",
    gallery: ["presenterLyrics", "presenterSlides"],
    frame: "laptop",
    platforms: "Windows and Mac",
    primary: { label: "Download", href: LINKS.downloads },
    secondary: { label: "Plans and accounts", href: LINKS.studioPresenter },
  },
  {
    slug: "go",
    category: "Podcasts and Audio Content",
    short: "Sermons and podcasts from churches, ministries and creators.",
    name: "Sermfy Go",
    summary: "Podcasts from churches, ministries and creators.",
    headline: "Sermons and podcasts, wherever you are.",
    intro:
      "Listen to podcasts from churches, ministries and creators, follow the shows you love, and publish your own with Creator Studio.",
    mark: { src: "/brand/go-mark-light.png", width: 529, height: 406, onDark: "/brand/go-mark.png" },
    accent: "#c0fb01",
    theme: "dark",
    highlights: [
      "Podcasts from churches, ministries and creators",
      "Follow shows, like, save and comment",
      "Recommendations made for each listener",
      "Share any show or episode with a link",
      "Creator Studio to publish your own podcast",
    ],
    features: [
      {
        title: "Listening",
        items: [
          "Shows and episodes from churches, ministries and creators",
          "Playlists, history and playback speed",
          "Download episodes to listen offline in the Android app",
          "Recommendations made for each listener",
        ],
      },
      {
        title: "Community",
        items: [
          "Follow shows and people",
          "Like, save and comment",
          "Public profiles and share links",
          "Notifications for new episodes",
        ],
      },
      {
        title: "Creator Studio",
        items: [
          "Upload shows and episodes",
          "Every episode is reviewed before it goes public",
          "Reply to comments and see your listens",
        ],
      },
    ],
    hero: "goWebHome",
    gallery: ["goPhoneHome", "creatorStudio"],
    frame: "browser",
    platforms: "Web, on any computer or phone",
    primary: { label: "Open Sermfy Go", href: LINKS.go },
    secondary: { label: "Creator Studio", href: LINKS.creator },
  },
  {
    slug: "ladle",
    category: "Data Recovery Software",
    short: "Recover deleted photos, videos and documents from cards and drives.",
    name: "Ladle Data Recovery",
    summary: "Recover deleted files from memory cards, USB drives and hard disks.",
    headline: "Get your lost files back.",
    intro:
      "Scan a memory card, USB drive or hard disk and see what can be recovered. Scanning and previews are free. Pay GHS 30 once to recover files on your computer.",
    mark: { src: "/brand/ladle-icon.png", width: 256, height: 256 },
    accent: "#19d3bd",
    theme: "dark",
    highlights: [
      "Deleted photos, videos and documents",
      "Memory cards and drives that were formatted",
      "Partitions that disappeared",
      "Previews before you pay",
      "Never writes to the drive it scans",
    ],
    features: [
      {
        title: "What it recovers",
        items: [
          "Photos, including RAW photos from many cameras",
          "Videos, music, documents and archives",
          "File names and folders, where the drive still has them",
        ],
      },
      {
        title: "When it helps",
        items: [
          "Files were deleted by mistake",
          "A card or drive was quick formatted",
          "A partition was deleted or is missing",
        ],
      },
      {
        title: "Where it works",
        items: [
          "Memory cards, USB drives and hard disks",
          "FAT32, exFAT and NTFS",
          "SSDs often erase deleted files for good, so less can be recovered from them",
          "The drive Windows runs from cannot be scanned",
        ],
      },
      {
        title: "Price",
        items: [
          "Free to download, scan and preview",
          "GHS 30 to recover, paid once for each computer",
          "Pay by Mobile Money or card",
        ],
      },
    ],
    hero: "ladleResults",
    gallery: [],
    frame: "monitor",
    platforms: "Windows 10 and 11. Free to scan, GHS 30 to recover.",
    primary: { label: "Download for Windows", href: LINKS.ladleWindows },
  },
];

/**
 * Products on the way, shown on the homepage as "Coming soon" with no link and no screenshot
 * (Evventry is not open to the public yet).
 */
export const UPCOMING: {
  id: string;
  name: string;
  category: string;
  summary: string;
  mark?: { src: string; width: number; height: number };
}[] = [
  {
    id: "evventry",
    name: "Evventry",
    category: "Event Management and Ticketing",
    summary: "Event ticketing and attendee check-in.",
    mark: { src: "/brand/evventry-mark.png", width: 388, height: 418 },
  },
];

/**
 * Customer stories for the homepage. Only real words from real customers, each with their
 * permission. While this is empty the section is hidden on the live site (see docs/website-assets.md).
 */
export const TESTIMONIALS: { quote: string; name: string; role: string; organisation: string; product?: ProductSlug }[] = [];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export type AppStatus = "available" | "install" | "coming";

export type App = {
  name: string;
  /** `full`: a square app icon that fills its tile; otherwise a mark centred on `tile`. */
  icon: { src: string; width: number; height: number; tile?: string; full?: boolean };
  description: string;
  platforms: string;
  status: AppStatus;
  statusLabel: string;
  /** Anchor on /apps, e.g. /apps#sermfy-go (the Go website's Get the app links there). */
  id?: string;
  action?: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** A line under the buttons, e.g. version and size. */
  note?: string;
  /** Shown when the web app can be added to a home screen. */
  installable?: boolean;
  /** Left off the site while true, but kept here so it can come back. */
  hidden?: boolean;
  screen?: keyof typeof SCREENS;
};

export const APP_GROUPS: { id: string; title: string; apps: App[] }[] = [
  {
    id: "web",
    title: "Web apps",
    apps: [
      {
        name: "Sermfy CMS",
        icon: { src: "/brand/sermfy-mark.png", width: 238, height: 240 },
        description: "Church management in the browser, for church staff.",
        platforms: "Any browser",
        status: "available",
        statusLabel: "Available",
        action: { label: "Sign in", href: LINKS.cmsSignIn },
        installable: true,
        screen: "cmsDashboard",
      },
      {
        name: "Sermfy Go",
        icon: { src: "/brand/go-icon.png", width: 256, height: 256, full: true },
        description: "Listen to podcasts from churches, ministries and creators.",
        platforms: "Any browser",
        status: "available",
        statusLabel: "Available",
        action: { label: "Open", href: LINKS.go },
        installable: true,
        screen: "goWebHome",
      },
      {
        name: "Sermfy Creator Studio",
        icon: { src: "/brand/go-mark.png", width: 529, height: 406, tile: "#044a1a" },
        description: "Publish shows and episodes to Sermfy Go.",
        platforms: "Any browser",
        status: "available",
        statusLabel: "Available",
        action: { label: "Open", href: LINKS.creator },
        screen: "creatorStudio",
      },
    ],
  },
  {
    id: "mobile",
    title: "Phone apps",
    apps: [
      {
        name: "Sermfy Admin",
        icon: { src: "/brand/admin-icon.png", width: 256, height: 256, full: true },
        id: "sermfy-admin",
        description: "Sermfy CMS on your phone, for church staff. Sign in with your Sermfy CMS login.",
        platforms: "Android app. iPhone app coming soon.",
        status: "available",
        statusLabel: "Android download",
        action: { label: "Download for Android", href: LINKS.adminAndroid },
        note: "Version 0.2.13, about 92 MB",
        screen: "adminApp",
      },
      {
        id: "sermfy-members",
        name: "Sermfy Members",
        hidden: MEMBERS_APP_HIDDEN,
        icon: { src: "/brand/member-icon.png", width: 256, height: 256, full: true },
        description: "The app for church members. Sign in with your church code.",
        platforms: "Android app. iPhone app coming soon.",
        status: "available",
        statusLabel: "Android download",
        action: { label: "Download for Android", href: LINKS.membersAndroid },
        note: "Version 0.4.2, about 75 MB",
        screen: "memberPortal",
      },
      {
        id: "sermfy-go",
        name: "Sermfy Go",
        icon: { src: "/brand/go-icon.png", width: 256, height: 256, full: true },
        description: "Podcasts from churches, ministries and creators, with downloads for listening offline.",
        platforms: "Android app. On iPhone, use the web app for now: iPhone app coming soon.",
        status: "available",
        statusLabel: "Android download",
        action: { label: "Download for Android", href: LINKS.goAndroid },
        secondary: { label: "Open on the web", href: LINKS.go },
        note: "Version 0.2.10, about 112 MB",
        installable: true,
        screen: "goPhoneHome",
      },
      {
        id: "sermfy-remote",
        name: "Sermfy Remote",
        icon: { src: "/brand/remote-icon.png", width: 256, height: 256, full: true },
        description:
          "Control Sermfy Stream and Sermfy Presenter from a phone, and send lyrics to the Presenter operator. Scan the code the computer shows to connect.",
        platforms: "Android app. Works with Sermfy Stream and Sermfy Presenter on the same Wi-Fi.",
        status: "available",
        statusLabel: "Android download",
        action: { label: "Download for Android", href: LINKS.remoteAndroid },
        secondary: { label: "Privacy", href: LINKS.remotePrivacy },
        note: "Version 1.0.1, about 33 MB",
        screen: "remoteHome",
      },
      {
        id: "sermfy-camera",
        name: "Sermfy Camera",
        icon: { src: "/brand/camera-icon.png", width: 256, height: 256, full: true },
        description: "Turns a phone into a wireless camera for Sermfy Stream, with ON AIR tally. Scan the code Sermfy Stream shows to connect.",
        platforms: "Android app. Works with Sermfy Stream on Windows and Mac.",
        status: "available",
        statusLabel: "Android download",
        action: { label: "Download for Android", href: LINKS.cameraAndroid },
        secondary: { label: "Privacy", href: LINKS.cameraPrivacy },
        note: "Version 1.0.1, about 15 MB",
        screen: "cameraOnAir",
      },
    ],
  },
  {
    id: "desktop",
    title: "Desktop apps",
    apps: [
      {
        name: "Sermfy Stream",
        icon: { src: "/brand/stream-mark.png", width: 341, height: 343, tile: "#111317" },
        description: "Live video production and streaming.",
        platforms: "Windows and Mac",
        status: "available",
        statusLabel: "Available",
        action: { label: "Download", href: LINKS.downloads },
        screen: "streamProduction",
      },
      {
        name: "Sermfy Presenter",
        icon: { src: "/brand/presenter-mark.png", width: 316, height: 260 },
        description: "Lyrics, scripture and slides for the big screen.",
        platforms: "Windows and Mac",
        id: "sermfy-presenter",
        status: "available",
        statusLabel: "Available",
        action: { label: "Download", href: LINKS.downloads },
        secondary: { label: "See Presenter", href: "/products/presenter" },
        note: "Version 0.2.5",
        screen: "presenterScripture",
      },
      {
        name: "Ladle Data Recovery",
        icon: { src: "/brand/ladle-icon.png", width: 256, height: 256, full: true },
        description: "Recover deleted files from memory cards, USB drives and hard disks.",
        platforms: "Windows 10 and 11",
        id: "ladle",
        status: "available",
        statusLabel: "Available",
        action: { label: "Download for Windows", href: LINKS.ladleWindows },
        secondary: { label: "See Ladle", href: "/products/ladle" },
        note: "Version 0.3.0, about 164 MB. Free to scan, GHS 30 to recover.",
        screen: "ladleResults",
      },
    ],
  },
];

/**
 * Churches shown under "Churches using Sermfy CMS". Logos are each church's own file.
 * Nothing shows on the live site until `LOGOS_APPROVED` is true: the owner must confirm each
 * church agreed to have its logo shown, and supply the files (see docs/website-assets.md).
 */
export const LOGOS_APPROVED = false;

export const CHURCHES: { name: string; logo: string | null; width: number; height: number }[] = [
  { name: "Breakthrough Family Ministries International", logo: null, width: 770, height: 770 },
  { name: "Altar of Fire", logo: null, width: 1280, height: 1280 },
  { name: "Christ Revival Nation", logo: null, width: 1080, height: 1080 },
  { name: "Grace Community Baptist Church", logo: null, width: 0, height: 0 },
];
