// All copy lives here. Edit freely.
import deviceIndex from "../assets/work/device-index.png";
import json2ts from "../assets/work/json2ts.png";

export const site = {
  name: "Yash Chauhan",
  role: "Software Engineer",
  location: "Vadodara, India",
  timezone: "Asia/Kolkata",
  handle: "yc_codes",
  headline: "I build software for people with <em>better things</em> to do.",
  subhead:
    "I work across the stack with TypeScript, React and Flutter, and care about the details that make software feel considered: performance, clarity and craft.",
  description:
    "Yash Chauhan is a software engineer in Vadodara, India, building products for the web and mobile with TypeScript, React, Next.js and Flutter.",
  primaryContact: { label: "DM me on Instagram", href: "https://www.instagram.com/yc_codes" },
};

export const links = [
  { label: "Instagram", href: "https://www.instagram.com/yc_codes", handle: "@yc_codes" },
  { label: "X", href: "https://x.com/yc_codes", handle: "@yc_codes" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yc9274", handle: "in/yc9274" },
  { label: "GitHub", href: "https://github.com/yc-codes", handle: "yc-codes" },
  { label: "Telegram", href: "https://t.me/yc_codes", handle: "@yc_codes" },
];

export type Project = {
  title: string;
  year: string;
  href: string;
  source?: string;
  kind: string;
  summary: string;
  stack: string[];
  facts: { label: string; value: string }[];
  image?: ImageMetadata;
  imageAlt?: string;
  url?: string; // shown in the browser frame
};

export const projects: Project[] = [
  {
    title: "The Device Index",
    year: "2026",
    href: "https://the-apple-index.vercel.app",
    kind: "Product",
    summary:
      "A price-comparison index for laptops, phones, tablets and wearables. It normalises the same configuration across regions and converts it to your currency, so buyers can see where a device is genuinely cheapest.",
    stack: ["TypeScript", "Next.js"],
    facts: [
      { label: "Coverage", value: "Up to 39 countries" },
      { label: "Status", value: "Live, in active development" },
    ],
    image: deviceIndex,
    imageAlt: "The Device Index homepage showing a MacBook Air price comparison across countries",
    url: "the-apple-index.vercel.app",
  },
  {
    title: "json2ts",
    year: "2021",
    href: "https://json2ts.vercel.app",
    source: "https://github.com/yc-codes/json-2-ts",
    kind: "Open source",
    summary:
      "A developer tool that turns any JSON payload into typed TypeScript interfaces instantly, entirely in the browser. Built to remove a repetitive step from everyday API work.",
    stack: ["TypeScript", "Next.js"],
    facts: [
      { label: "GitHub", value: "61 stars · 3 forks" },
      { label: "Status", value: "Maintained" },
    ],
    image: json2ts,
    imageAlt: "json2ts interface: JSON input on the left, generated TypeScript on the right",
    url: "json2ts.vercel.app",
  },
  {
    title: "Rainbow",
    year: "2021",
    href: "https://github.com/yc-codes/rainbow",
    kind: "Mobile app",
    summary:
      "A colour palette generator for Android, built in Flutter and published on the Play Store. Generates harmonious palettes and exports them for design work.",
    stack: ["Flutter", "Dart"],
    facts: [
      { label: "Platform", value: "Android" },
      { label: "GitHub", value: "6 stars" },
    ],
  },
];

export const experience = [
  { org: "Kodemakers", orgHref: "https://github.com/kodemakers", role: "Software Engineer", period: "Present" },
  { org: "Independent", role: "Open source & personal products", period: "2017 — Present" },
];

export const capabilities = [
  { title: "Web", items: ["TypeScript", "React", "Next.js", "Astro", "Node.js"] },
  { title: "Mobile", items: ["Flutter", "Dart", "Android", "PWAs"] },
  { title: "Backend & tooling", items: ["PHP / Laravel", "REST APIs", "GitHub Actions", "Rust (exploring)"] },
  { title: "AI agents", items: ["Claude Code", "Codex", "Agent workflows", "Context & architecture"] },
];

export const aiNote =
  "Claude, Codex and other agents help me build almost anything. I supply the architecture, context and healthy suspicion.";

export const archive = [
  { year: "2023", title: "vscode-react-lazy-imports", note: "VS Code helper for React lazy imports", stack: "TypeScript", href: "https://github.com/yc-codes/vscode-react-lazy-imports" },
  { year: "2022", title: "nushell-build", note: "CI to compile portable Nushell binaries", stack: "GitHub Actions", href: "https://github.com/yc-codes/nushell-build" },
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
