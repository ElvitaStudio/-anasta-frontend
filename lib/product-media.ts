/** Абсолютний URL для Next/Image та <img> (локальні файли API під /uploads/). */

export function apiOrigin(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(
    /\/$/,
    "",
  );
}

export function resolveProductImageSrc(pathOrUrl: string): string {
  if (!pathOrUrl) return "";
  if (pathOrUrl.startsWith("/uploads/")) {
    return `${apiOrigin()}${pathOrUrl}`;
  }
  return pathOrUrl;
}

export type ProductLike = {
  image_url: string;
  images?: string[];
};

/** Головне фото (перше в галереї або image_url). */
export function productMainImageSrc(p: ProductLike): string {
  const raw = p.images?.[0] ?? p.image_url;
  return resolveProductImageSrc(raw);
}

/** Усі фото для галереї (той самий порядок: головне перше). */
export function productGallerySrcs(p: ProductLike): string[] {
  const rel = p.images?.length
    ? p.images
    : p.image_url
      ? [p.image_url]
      : [];
  return rel.map(resolveProductImageSrc).filter(Boolean);
}
