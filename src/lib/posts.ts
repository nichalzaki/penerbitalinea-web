import { getCollection, type CollectionEntry } from 'astro:content';
import taxonomy from '../data/categories.json';

export type Post = CollectionEntry<'blog'>;

const pad = (n: number) => String(n).padStart(2, '0');

export function slugify(s: string): string {
  return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const catSlug = (name: string) => (taxonomy.categories as Record<string, string>)[name] ?? slugify(name);
export const tagSlug = (name: string) => (taxonomy.tags as Record<string, string>)[name] ?? slugify(name);

// URL artikel mengikuti pola permalink WordPress lama: /tahun/bulan/tanggal/slug/
export function postUrl(p: Post): string {
  const d = p.data.date;
  return `/${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${p.data.slug}/`;
}

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('blog', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function plainText(p: Post): string {
  return (p.body ?? '')
    .replace(/<(style|script)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_>`\[\]]/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function excerpt(p: Post, words = 20): string {
  if (p.data.excerpt) return p.data.excerpt;
  const w = plainText(p).split(' ');
  return w.slice(0, words).join(' ') + (w.length > words ? '…' : '');
}

export const readingTime = (p: Post) => `${Math.max(1, Math.ceil(plainText(p).split(' ').length / 200))} menit baca`;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
