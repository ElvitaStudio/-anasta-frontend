/** Slugs у URL → значення category / subcategory з БД (українські рядки). */

export type NavSubItem = { label: string; slug: string };
export type NavItem = { title: string; slug: string; children: NavSubItem[] };

export const CATALOG_NAV: NavItem[] = [
  {
    title: "Сумки",
    slug: "sumky",
    children: [
      { label: "Жіночі", slug: "zhinochi" },
      { label: "Чоловічі", slug: "cholovichi" },
      { label: "Дорожні", slug: "dorozhni" },
    ],
  },
  { title: "Рюкзаки", slug: "ryukzaky", children: [] },
  {
    title: "Аксесуари",
    slug: "aksesuary",
    children: [
      { label: "Гаманці", slug: "hamantsi" },
      { label: "Ремені", slug: "remeni" },
    ],
  },
  {
    title: "Взуття",
    slug: "vzuttya",
    children: [
      { label: "Чоловіче", slug: "choloviche-vz" },
      { label: "Жіноче", slug: "zhinoche-vz" },
      { label: "Унісекс", slug: "uniseks" },
    ],
  },
  {
    title: "Одяг",
    slug: "odyag",
    children: [
      { label: "Чоловіче", slug: "choloviche-od" },
      { label: "Жіноче", slug: "zhinoche-od" },
    ],
  },
];

const CATEGORY_BY_SLUG: Record<string, string> = {
  sumky: "Сумки",
  ryukzaky: "Рюкзаки",
  aksesuary: "Аксесуари",
  vzuttya: "Взуття",
  odyag: "Одяг",
};

/** Підкатегорія за парою (categorySlug, subSlug). */
function subLabelFromSlugs(
  catSlug: string,
  subSlug: string,
): string | null {
  const item = CATALOG_NAV.find((x) => x.slug === catSlug);
  if (!item) return null;
  const sub = item.children.find((c) => c.slug === subSlug);
  return sub ? sub.label : null;
}

export function resolveCatalogFilters(
  categorySlug?: string | null,
  subcategorySlug?: string | null,
): { category: string | null; subcategory: string | null } {
  const cs = (categorySlug || "").trim().toLowerCase();
  if (!cs) return { category: null, subcategory: null };
  const cat = CATEGORY_BY_SLUG[cs] || null;
  if (!cat) return { category: null, subcategory: null };
  const ss = (subcategorySlug || "").trim().toLowerCase();
  if (!ss) return { category: cat, subcategory: null };
  const sub = subLabelFromSlugs(cs, ss);
  return { category: cat, subcategory: sub };
}

export function catalogHref(catSlug: string, subSlug?: string): string {
  const q = new URLSearchParams({ category: catSlug });
  if (subSlug) q.set("subcategory", subSlug);
  return `/catalog?${q.toString()}`;
}
