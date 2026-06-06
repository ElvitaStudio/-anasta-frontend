import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/ProductDetailView";
import { fetchProductServer } from "@/lib/server-api";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const p = await fetchProductServer(params.id);
  if (!p) return notFound();
  return <ProductDetailView product={p} />;
}
