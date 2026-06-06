/** Відображення рейтингу золотими «зірками» (заповнені / порожні). */
export function ratingStars(rating: number): string {
  const n = Math.min(5, Math.max(1, Math.round(rating)));
  return "★".repeat(n) + "☆".repeat(5 - n);
}
