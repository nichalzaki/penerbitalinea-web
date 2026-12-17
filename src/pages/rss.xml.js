import rss from '@astrojs/rss';
import { getPosts, postUrl, excerpt } from '../lib/posts';
import { SITE } from '../data/site';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.date, description: excerpt(p, 40), link: postUrl(p) })),
  });
}
