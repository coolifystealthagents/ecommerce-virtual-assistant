import type { BlogPost, ResearchPost } from './types';
import { december19BlogPosts } from './december19BlogPosts';
import { december29BlogPosts } from './december29BlogPosts';
import { december30BlogPosts } from './december30BlogPosts';
import { december16BlogPosts } from './december16BlogPosts';
import { december18BlogPosts } from './december18BlogPosts';
import { december17BlogPosts } from './december17BlogPosts';
import { december15BlogPosts } from './december15BlogPosts';
import { november03BlogPosts } from './november03-blog';
import { november04BlogPosts } from './november04-blog';
import { november05BlogPosts } from './november05-blog';
import { november06BlogPosts } from './november06-blog';
import { november09BlogPosts } from './november09-blog';
import { november10BlogPosts } from './november10-blog';
import { november19BlogPosts } from './november19BlogPosts';
import { november20BlogPosts } from './november20BlogPosts';
import { november21BlogPosts } from './november21BlogPosts';
import { november23BlogPosts } from './november23BlogPosts';
import { november24BlogPosts } from './november24BlogPosts';
import { november22BlogPosts } from './november22BlogPosts';
import { november18BlogPosts } from './november18BlogPosts';
import { november17BlogPosts } from './november17BlogPosts';
import { november16BlogPosts } from './november16BlogPosts';
import { november11BlogPosts } from './november11-blog';
import { november08BlogPosts } from './november08-blog';
import { november07BlogPosts } from './november07-blog';
import { november02BlogPosts } from './november02-blog';
import { november01BlogPosts } from './november01-blog';
import { november03ResearchPosts } from './november03-research';
import { november04ResearchPosts } from './november04-research';
import { november05ResearchPosts } from './november05-research';
import { november06ResearchPosts } from './november06-research';
import { november09ResearchPosts } from './november09-research';
import { november10ResearchPosts } from './november10-research';
import { november19ResearchPosts } from './november19ResearchPosts';
import { november20ResearchPosts } from './november20ResearchPosts';
import { november21ResearchPosts } from './november21ResearchPosts';
import { november23ResearchPosts } from './november23ResearchPosts';
import { november24ResearchPosts } from './november24ResearchPosts';
import { november22ResearchPosts } from './november22ResearchPosts';
import { november18ResearchPosts } from './november18ResearchPosts';
import { november17ResearchPosts } from './november17ResearchPosts';
import { november16ResearchPosts } from './november16ResearchPosts';
import { november11ResearchPosts } from './november11-research';
import { november08ResearchPosts } from './november08-research';
import { november07ResearchPosts } from './november07-research';
import { november02ResearchPosts } from './november02-research';
import { november01ResearchPosts } from './november01-research';
import { october22BlogBatch, october22ResearchBatch } from './october22Batch';
import { october26BlogBatch } from './october26Blog';
import { october28BlogBatch } from './october28Blog';
import { october27BlogBatch } from './october27Blog';
import { october26ResearchBatch } from './october26Research';
import { october28ResearchBatch } from './october28Research';
import { october27ResearchBatch } from './october27Research';
import { october25BlogBatch } from './october25Blog';
import { october25ResearchBatch } from './october25Research';

export const blogPosts: BlogPost[] = [
  ...december30BlogPosts,
  ...december29BlogPosts,
  ...december19BlogPosts,
  ...december18BlogPosts,
  ...december17BlogPosts,
  ...december16BlogPosts,
  ...december15BlogPosts,
  ...november19BlogPosts,
  ...november20BlogPosts,
  ...november21BlogPosts,
  ...november23BlogPosts,
  ...november24BlogPosts,
  ...november22BlogPosts,
  ...november18BlogPosts,
  ...november17BlogPosts,
  ...november16BlogPosts,
  ...november03BlogPosts,
  ...november04BlogPosts,
  ...november05BlogPosts,
  ...november06BlogPosts,
  ...november09BlogPosts,
  ...november10BlogPosts,
  ...november11BlogPosts,
  ...november08BlogPosts,
  ...november07BlogPosts,
  ...november02BlogPosts,
  ...november01BlogPosts,
  ...october28BlogBatch,
  ...october27BlogBatch,
  ...october26BlogBatch,
  ...october25BlogBatch,
  ...october22BlogBatch
];

export const researchPosts: ResearchPost[] = [
  ...november19ResearchPosts,
  ...november20ResearchPosts,
  ...november21ResearchPosts,
  ...november23ResearchPosts,
  ...november24ResearchPosts,
  ...november22ResearchPosts,
  ...november18ResearchPosts,
  ...november17ResearchPosts,
  ...november16ResearchPosts,
  ...november03ResearchPosts,
  ...november04ResearchPosts,
  ...november05ResearchPosts,
  ...november06ResearchPosts,
  ...november09ResearchPosts,
  ...november10ResearchPosts,
  ...november11ResearchPosts,
  ...november08ResearchPosts,
  ...november07ResearchPosts,
  ...november02ResearchPosts,
  ...november01ResearchPosts,
  ...october28ResearchBatch,
  ...october27ResearchBatch,
  ...october26ResearchBatch,
  ...october25ResearchBatch,
  ...october22ResearchBatch
];

export const nav = [{ href: '/services', label: 'Services' },{ href: '/about', label: 'About' },{ href: '/blog', label: 'Blog' },{ href: '/research', label: 'Research' },{ href: '/contact-us', label: 'Contact' }];
export function serviceBySlug(slug: string) { return undefined; }
export function blogBySlug(slug: string) { return blogPosts.find((post) => post.slug === slug); }
export function researchBySlug(slug: string) { return researchPosts.find((post) => post.slug === slug); }
