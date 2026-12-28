export interface Guide {
  /** URL path and markdown file name: /promote <- content/promote.md */
  slug: string;
  /** Word people comment on the reel to get this guide */
  keyword: string;
  description: string;
  /** hi-Latn = Hindi written in Latin letters (Hinglish) */
  lang: "en" | "hi-Latn";
}

export const SITE_URL = "https://vectordevv.netlify.app";
export const INSTAGRAM_URL = "https://www.instagram.com/vector.devv";

export const GUIDES: Guide[] = [
  { slug: "promote", keyword: "PROMOTE", description: "18 free websites to promote your app", lang: "en" },
  { slug: "review", keyword: "REVIEW", description: "Play Store review checklist", lang: "en" },
  { slug: "app", keyword: "APP", description: "Testers Community guide", lang: "en" },
  { slug: "admob", keyword: "LINK", description: "AdMob hackathon details", lang: "en" },
  { slug: "edit", keyword: "EDIT", description: "Claude reel editing kit", lang: "en" },
  { slug: "claude", keyword: "CLAUDE", description: "25 free Claude Code plugins", lang: "hi-Latn" },
  { slug: "mobile", keyword: "MOBILE", description: "Antigravity mobile setup", lang: "hi-Latn" },
  { slug: "setup", keyword: "SETUP", description: "Viral hooks skill", lang: "hi-Latn" },
  { slug: "design", keyword: "DESIGN", description: "App design system guide", lang: "hi-Latn" },
  { slug: "motion", keyword: "MOTION", description: "Website motion effects prompt", lang: "hi-Latn" },
  { slug: "aws", keyword: "AWS", description: "AWS Amplify free setup", lang: "hi-Latn" },
  { slug: "email", keyword: "EMAIL", description: "Mailflare custom email setup", lang: "hi-Latn" },
];
