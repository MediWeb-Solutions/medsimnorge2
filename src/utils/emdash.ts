import type { APIContext } from "astro";
import {
  getEmDashCollection,
  getEmDashEntry,
  getMenuWithCacheHint,
  getSiteSettingsWithCacheHint,
} from "emdash";
import type { ConferenceItem, NavLink } from "../data/site";
import { CONFERENCES_FALLBACK } from "../data/site";

function setCacheHint(Astro: Pick<APIContext, "cache">, cacheHint: unknown) {
  if (Astro.cache?.enabled && cacheHint) {
    Astro.cache.set(cacheHint as Parameters<NonNullable<APIContext["cache"]>["set"]>[0]);
  }
}

export async function safeGetSiteSettings(Astro: Pick<APIContext, "cache">) {
  try {
    const result = await getSiteSettingsWithCacheHint();
    setCacheHint(Astro, result.cacheHint);
    return result.data;
  } catch {
    return undefined;
  }
}

export async function safeGetMenu(
  Astro: Pick<APIContext, "cache">,
  name: string,
  fallback: NavLink[],
): Promise<NavLink[]> {
  try {
    const result = await getMenuWithCacheHint(name);
    setCacheHint(Astro, result.cacheHint);
    const items = result.data?.items;
    if (items && items.length > 0) {
      return items.map((item) => ({
        label: item.label,
        url: item.url,
        target: item.target ?? undefined,
      }));
    }
  } catch {
    // Fall back when EmDash database is not yet initialized
  }
  return fallback;
}

export async function safeGetConferences(Astro: Pick<APIContext, "cache">): Promise<{
  featured: ConferenceItem;
  past: ConferenceItem[];
}> {
  try {
    const result = await getEmDashCollection("conferences", {
      status: "published",
      orderBy: { year: "desc" },
      limit: 20,
    });
    setCacheHint(Astro, result.cacheHint);

    if (!result.error && result.entries && result.entries.length > 0) {
      const mapped: ConferenceItem[] = result.entries.map((entry) => ({
        slug: entry.id,
        title: entry.data.title,
        year: entry.data.year,
        city: entry.data.city,
        dates: entry.data.dates,
        host: entry.data.host,
        chair: entry.data.chair,
        registrationStatus: entry.data.registration_status,
        featured: entry.data.featured,
        summary: entry.data.summary,
      }));

      const featured = mapped.find((c) => c.featured) ?? mapped[0];
      const past = mapped.filter((c) => c.slug !== featured.slug);
      return { featured, past };
    }
  } catch {
    // Fall back to static seed defaults before EmDash DB is populated
  }

  const [featured, ...past] = CONFERENCES_FALLBACK;
  return { featured, past };
}

export async function safeGetPageEntry(Astro: Pick<APIContext, "cache">, slug: string) {
  try {
    const result = await getEmDashEntry("pages", slug);
    setCacheHint(Astro, result.cacheHint);
    if (!result.error && result.entry) {
      return result.entry;
    }
  } catch {
    // Fall back when EmDash DB is not yet initialized
  }
  return null;
}

export async function safeGetConferenceEntry(Astro: Pick<APIContext, "cache">, slug: string) {
  try {
    const result = await getEmDashEntry("conferences", slug);
    setCacheHint(Astro, result.cacheHint);
    if (!result.error && result.entry) {
      return result.entry;
    }
  } catch {
    // Fall back when EmDash DB is not yet initialized
  }
  return null;
}
