// Profile, projects and archive entries.
import deviceIndex from "../assets/work/device-index.png";
import json2ts from "../assets/work/json2ts.png";

export const site = {
  name: "Yash Chauhan",
  role: "Software Engineer",
  location: "Vadodara, India",
  timezone: "Asia/Kolkata",
  email: "hello@yash.guru",
  handle: "yc_codes",
  greeting: "Hi, I’m",
  employer: { name: "Kode Creators", url: "https://kodecreators.com/" },
  tagline: "Your friendly neighbourhood AI developer.",
  jokes: [
    "I automate five-minute tasks in two. That leaves three for coffee.",
    "I ship in minutes and overthink in hours.",
    "I asked AI for a second opinion. It agreed with itself.",
    "I built a side project to keep track of my side projects.",
    "AI wrote the app. I moved the button two pixels to the left.",
    "I fixed a bug before breakfast. Git says I wrote it after dinner.",
    "I say “please” to AI. Mostly for the transcript.",
    "I turned a weekend idea into an app. It’s still Friday.",
    "I delegate to AI. It delegates the bugs back to me.",
    "I built a search tool for screenshots. Guess how I saved the link.",
    "I let AI plan my ride. I still take the long way home.",
    "It worked on the first try. I ran it again just to be sure.",
  ],
  description:
    "Yash Chauhan is a software engineer in Vadodara, India. Try his projects, from a searchable screenshot library to a bilingual songbook.",
};

export const links = [
  { label: "Email", href: `mailto:${site.email}`, handle: site.email, note: "Work and project enquiries" },
  { label: "Instagram", href: "https://www.instagram.com/yc_codes", handle: "@yc_codes", note: "Fastest way to reach me" },
  { label: "X", href: "https://x.com/yc_codes", handle: "@yc_codes", note: "Posts and DMs" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yc9274", handle: "in/yc9274", note: "Work history" },
  { label: "GitHub", href: "https://github.com/yc-codes", handle: "yc-codes", note: "Code and open source" },
  { label: "Telegram", href: "https://t.me/yc_codes", handle: "@yc_codes", note: "Direct chat" },
];

// Live GitHub numbers, read once per build; the fallbacks are used if the API is unreachable.
const repo: { stargazers_count?: number; forks_count?: number } | null = await fetch(
  "https://api.github.com/repos/yc-codes/json-2-ts",
  { headers: { "User-Agent": "portfolio-build" }, signal: AbortSignal.timeout(4000) },
)
  .then((r) => (r.ok ? r.json() : null))
  .catch(() => null);
const json2tsStats = { stars: repo?.stargazers_count ?? 61, forks: repo?.forks_count ?? 3 };

export type Project = {
  slug: string;
  teaser?: string;
  title: string;
  demo: "kept" | "dhatu" | "songbook" | "device" | "json";
  year: string;
  href: string;
  source?: string;
  kind: string;
  summary: string;
  facts: { label: string; value: string }[];
  buildNote: { problem: string; approach: string; consideration: string };
  image?: ImageMetadata;
  imageAlt?: string;
  url?: string; // shown in the browser frame
  video?: { src: string; poster: string; label: string }; // looping demo, replaces the image
};

export const projects: Project[] = [
  {
    slug: "kept",
    title: "Kept",
    teaser: "Find a screenshot on your Mac by typing a few words you remember from it.",
    demo: "kept",
    year: "2026",
    kind: "Mac app",
    href: "https://kept-topaz-ten.vercel.app/",
    source: "https://github.com/yc-codes/Kept",
    summary:
      "A private library for screenshots, links and notes on your Mac. Find a screenshot by searching for a word you remember seeing in it.",
    facts: [
      { label: "Platform", value: "macOS 14 or later" },
      { label: "Access", value: "Free and open source" },
    ],
    buildNote: {
      problem: "I can usually remember what a screenshot said. I rarely remember its filename.",
      approach: "Kept reads text on your Mac and indexes it alongside titles, notes and links. You can also give an AI assistant read-only access to the library.",
      consideration: "The library stays on your Mac. If you connect a cloud-based assistant, it may send the items it reads to its provider.",
    },
    video: {
      src: "/media/kept.mp4",
      poster: "/media/kept-poster.jpg",
      label: "Finding a saved mountain photo in Kept by searching for a word in its note",
    },
  },
  {
    slug: "dhatu",
    title: "Dhatu",
    teaser: "Try UI components in a print studio, then copy their source into your own app.",
    demo: "dhatu",
    year: "2026",
    kind: "Component library",
    href: "https://dhatu-9y2.pages.dev/",
    source: "https://github.com/yc-codes/dhatu",
    url: "dhatu-9y2.pages.dev",
    summary:
      "An open-source collection of interface components for developers and AI agents. Try them in a live demo, then copy the source into your project.",
    facts: [
      { label: "Examples", value: "Print studio, gallery and workspace" },
      { label: "Licence", value: "MIT" },
    ],
    buildNote: {
      problem: "An isolated button demo tells you very little about how it works alongside other controls.",
      approach: "I built an interactive print studio where you can change patterns and colours, then inspect the components behind each control.",
      consideration: "Owning the source makes customisation easy. It also means you decide when and how to bring in updates.",
    },
    video: {
      src: "/media/dhatu.mp4",
      poster: "/media/dhatu-poster.jpg",
      label: "Changing patterns and colours in Dhatu’s print studio and browsing the component gallery",
    },
  },
  {
    slug: "peoples-theatre-laboratory",
    title: "Peoples Theatre Laboratory",
    demo: "songbook",
    buildNote: {
      problem: "A songbook needs to serve readers in Hindi and Gujarati while remaining easy for the collective to publish.",
      approach: "I built a custom admin for the collective. When someone publishes a change, the site regenerates the public pages.",
      consideration: "Readers see the previous version for a few moments while the updated page is generated.",
    },
    year: "2026",
    href: "https://peoplestheatrelaboratory.com",
    kind: "Website & CMS",
    summary:
      "A bilingual songbook for a Vadodara theatre collective. Readers can explore 45 songs from 19 voices in Hindi and Gujarati.",
    facts: [
      { label: "Library", value: "45 songs from 19 voices" },
      { label: "Status", value: "Live" },
    ],
    url: "peoplestheatrelaboratory.com",
    video: {
      src: "/media/ptl.mp4",
      poster: "/media/ptl-poster.jpg",
      label: "Demo of the Peoples Theatre Laboratory site: the video homepage and last gathering, searching the songbook, and reading a song's lyrics in Hindi",
    },
  },
  {
    slug: "the-device-index",
    title: "The Device Index",
    demo: "device",
    buildNote: {
      problem: "A cheaper listing is only useful if it represents the same device configuration.",
      approach: "The index normalises configurations across regions, then converts prices into the buyer’s currency for comparison.",
      consideration: "A converted listing price is a starting point for a purchase decision. Import costs, local taxes and warranty terms still need checking.",
    },
    year: "2026",
    href: "https://the-device-index.vercel.app",
    kind: "Product",
    summary:
      "See what the same phone, tablet or laptop costs in up to 39 countries. The index converts every price to your currency.",
    facts: [
      { label: "Coverage", value: "Up to 39 countries" },
      { label: "Status", value: "Live, in active development" },
    ],
    image: deviceIndex,
    imageAlt: "The Device Index homepage showing a MacBook Air price comparison across countries",
    url: "the-device-index.vercel.app",
    video: {
      src: "/media/device-index.mp4",
      poster: "/media/device-index-poster.jpg",
      label: "Demo of The Device Index: browsing featured comparisons, filtering the catalogue and opening a MacBook Pro price comparison",
    },
  },
  {
    slug: "json2ts",
    title: "json2ts",
    demo: "json",
    buildNote: {
      problem: "Writing TypeScript interfaces by hand repeats information already present in an API response.",
      approach: "The app uses json-to-ts to infer interfaces from JSON, entirely in the browser. The playground here uses the same converter.",
      consideration: "An example payload cannot describe every possible response. Review optional fields and nullable values against the API contract.",
    },
    year: "2021",
    href: "https://json2ts.vercel.app",
    source: "https://github.com/yc-codes/json-2-ts",
    kind: "Open source",
    summary:
      "I built this tool to save myself a repetitive step when working with APIs. Paste a JSON response and get TypeScript interfaces right in your browser.",
    facts: [
      { label: "GitHub", value: `${json2tsStats.stars} stars · ${json2tsStats.forks} forks` },
      { label: "Status", value: "Maintained" },
    ],
    image: json2ts,
    imageAlt: "json2ts interface: JSON input on the left, generated TypeScript on the right",
    url: "json2ts.vercel.app",
    video: {
      src: "/media/json2ts.mp4",
      poster: "/media/json2ts-poster.jpg",
      label: "Demo of json2ts: typing a JSON payload and watching TypeScript interfaces generate live",
    },
  },
];

export const archive = [
  { year: "2023", title: "vscode-react-lazy-imports", note: "VS Code helper for React lazy imports", href: "https://github.com/yc-codes/vscode-react-lazy-imports" },
  { year: "2022", title: "nushell-build", note: "CI to compile portable Nushell binaries", href: "https://github.com/yc-codes/nushell-build" },
  { year: "2021", title: "Rainbow", note: "Colour palette generator for Android", href: "https://github.com/yc-codes/rainbow" },
  { year: "2021", title: "Next.js i18n starter", note: "Starter kit for multilingual websites", href: "https://github.com/yc-codes/next-tailwind-i18n-l10n-starter" },
  { year: "2021", title: "GitHub for Flutter", note: "A mobile client for GitHub", href: "https://github.com/yc-codes/github-flutter" },
  { year: "2020", title: "Color Picker", note: "Lightweight colour picker for the web", href: "https://github.com/yc-codes/color-picker" },
  { year: "2018", title: "FairShare", note: "Private, secure video sharing", href: "https://github.com/yc-codes/FairShare" },
];

export const personal = {
  label: "Outside work",
  text: "When I'm away from the keyboard, I'm usually riding my Honda CB350C. Long rides are where I do my clearest thinking.",
};

export const pool = {
  label: "Pool",
  text: "I love a good game of pool. My opponents usually need a rematch.",
};
