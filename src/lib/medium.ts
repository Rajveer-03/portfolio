export type MediumPost = {
  title: string;
  link: string;
  pubDate: string;
};

const FEED_URL = "https://medium.com/feed/@veermarwaha03";

function decodeEntities(text: string) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'");
}

export async function getMediumPosts(limit = 4): Promise<MediumPost[]> {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return [];

    const xml = await res.text();
    const items = xml.split("<item>").slice(1);

    return items.slice(0, limit).map((item) => {
      const title = decodeEntities(
        (item.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/)?.[1] ??
          item.match(/<title>([\s\S]*?)<\/title>/)?.[1] ??
          "Untitled").trim()
      );
      const link = (item.match(/<link>([\s\S]*?)<\/link>/)?.[1] ?? "#").trim();
      const pubDate = (item.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] ?? "").trim();
      return { title, link, pubDate };
    });
  } catch {
    return [];
  }
}
