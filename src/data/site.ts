// All copy lives here. Edit freely.
import deviceIndex from "../assets/work/device-index.png";
import json2ts from "../assets/work/json2ts.png";

export const site = {
  name: "Yash Chauhan",
  role: "Software Engineer",
  location: "Vadodara, India",
  timezone: "Asia/Kolkata",
  email: "yash@kodecreators.com",
  handle: "yc_codes",
  headline: "I build software for people with <em>better things</em> to do.",
  subhead:
    "I work across the stack with TypeScript, React and Flutter, and care about the details that make software feel considered: performance, clarity and craft.",
  description:
    "Yash Chauhan is a software engineer in Vadodara, India, building products for the web and mobile with TypeScript, React, Next.js and Flutter.",
  primaryContact: { label: "DM me on Instagram", href: "https://www.instagram.com/yc_codes" },
};

export const links = [
  { label: "Email", href: "mailto:yash@kodecreators.com", handle: "yash@kodecreators.com", note: "Work and project enquiries" },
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
export const json2tsStats = { stars: repo?.stargazers_count ?? 61, forks: repo?.forks_count ?? 3 };

export type Project = {
  title: string;
  year: string;
  href: string;
  source?: string;
  kind: string;
  summary: string;
  stack: string[];
  facts: { label: string; value: string }[];
  buildNote: { problem: string; approach: string; consideration: string };
  image?: ImageMetadata;
  imageAlt?: string;
  url?: string; // shown in the browser frame
  video?: { src: string; poster: string; label: string }; // looping demo, replaces the image
};

export const projects: Project[] = [
  {
    title: "Peoples Theatre Laboratory",
    buildNote: {
      problem: "A songbook needs to serve readers in Hindi and Gujarati while remaining easy for the collective to publish.",
      approach: "A custom admin handles publishing; the public pages re-render moments after content changes. The reading experience and editing workflow have separate jobs.",
      consideration: "Publishing is not instantaneous: there is a short interval before the updated page is ready.",
    },
    year: "2026",
    href: "https://peoplestheatrelaboratory.com",
    kind: "Website & CMS",
    summary:
      "The home of a Vadodara theatre collective: its gatherings, and the words of every song sung at them, in Hindi and Gujarati. Staff publish from a custom admin, and the live pages re-render moments later.",
    stack: ["Astro", "Payload CMS", "Next.js", "Postgres"],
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
    title: "The Device Index",
    buildNote: {
      problem: "A cheaper listing is only useful if it represents the same device configuration.",
      approach: "The index normalises configurations across regions, then converts prices into the buyer’s currency for comparison.",
      consideration: "A converted listing price is a starting point for a purchase decision; import costs, local taxes and warranty terms still need checking.",
    },
    year: "2026",
    href: "https://the-device-index.vercel.app",
    kind: "Product",
    summary:
      "A price-comparison index for laptops, phones, tablets and wearables. It normalises the same configuration across regions and converts it to your currency, so buyers can see where a device is genuinely cheapest.",
    stack: ["TypeScript", "React", "TanStack Start"],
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
    title: "json2ts",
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
      "A developer tool that turns any JSON payload into typed TypeScript interfaces instantly, entirely in the browser. Built to remove a repetitive step from everyday API work.",
    stack: ["TypeScript", "Next.js"],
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

export const experience = [
  { org: "Kode Creators", orgHref: "https://kodecreators.com/", role: "Software Engineer", period: "Present" },
  { org: "Independent", role: "Open source & personal products", period: "2017 — Present" },
];

export const capabilities = [
  { title: "Web", items: ["TypeScript", "React", "Next.js", "Astro", "Node.js"] },
  { title: "Mobile", items: ["Flutter", "Dart", "Android", "PWAs"] },
  { title: "Backend & tooling", items: ["PHP / Laravel", "REST APIs", "GitHub Actions", "Rust (exploring)"] },
  { title: "AI agents", items: ["Claude Code", "Codex", "Agent workflows", "Context & architecture"] },
];

export const aiNote =
  "I use Claude, Codex and other agents daily, and own the architecture, context and review that make their output shippable.";

export const archive = [
  { year: "2023", title: "vscode-react-lazy-imports", note: "VS Code helper for React lazy imports", stack: "TypeScript", href: "https://github.com/yc-codes/vscode-react-lazy-imports" },
  { year: "2022", title: "nushell-build", note: "CI to compile portable Nushell binaries", stack: "GitHub Actions", href: "https://github.com/yc-codes/nushell-build" },
  { year: "2021", title: "Rainbow", note: "Colour palette generator for Android", stack: "Flutter / Dart", href: "https://github.com/yc-codes/rainbow" },
  { year: "2021", title: "Next.js i18n starter", note: "Next.js + Tailwind with localisation built in", stack: "Next.js", href: "https://github.com/yc-codes/next-tailwind-i18n-l10n-starter" },
  { year: "2021", title: "GitHub for Flutter", note: "A GitHub client built in Flutter", stack: "Flutter", href: "https://github.com/yc-codes/github-flutter" },
  { year: "2020", title: "Color Picker", note: "Lightweight colour picker for the web", stack: "HTML / JS", href: "https://github.com/yc-codes/color-picker" },
  { year: "2018", title: "FairShare", note: "Private, secure video sharing", stack: "Java", href: "https://github.com/yc-codes/FairShare" },
];

export const personal = {
  label: "Outside work",
  text: "When I'm away from the keyboard, I'm usually riding my Honda CB350C. Long rides are where I do my clearest thinking.",
};

export const pool = {
  label: "Also",
  text: "I love a good game of pool. My opponents usually need a rematch.",
};
