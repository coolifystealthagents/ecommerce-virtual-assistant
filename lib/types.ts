export type Service = { slug: string; name: string; short: string; tasks: string[] };
export type ContentTable = { headers: string[]; rows: string[][] };
export type ContentSubsection = { heading: string; paragraphs: string[]; table?: ContentTable };
export type ContentSection = { heading: string; paragraphs: string[]; subsections?: ContentSubsection[]; table?: ContentTable };
export type BlogPost = { slug: string; title: string; description: string; category: string; publishedAt: string; readTime: string; thumbnail?: string; intro?: string[]; faqHeading?: string; sections: ContentSection[]; faq: { q: string; a: string }[]; references?: { label: string; url: string }[]; internalService: string; internalSibling: string; source: { label: string; url: string } };
export type ResearchPost = { slug: string; title: string; summary: string; cluster: string; publishedAt: string; thumbnail?: string; finding: string; sections?: ContentSection[]; sources: { label: string; url: string }[] };
export type SiteConfig = {
  name: string; domain: string; siteId: string; niche: string; audience: string; design: string;
  eyebrow: string; hero: string; heroAccent: string; heroBody: string; manifesto: string;
  primary: string; secondary: string; accent: string; canvas: string; ink: string;
  displayFont: string; bodyFont: string; heroImage: string; heroAlt: string;
  services: Service[]; categories: string[]; principles: string[]; sources: { label: string; url: string }[];
};
