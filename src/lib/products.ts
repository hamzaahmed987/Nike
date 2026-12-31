// Product catalogue from Supabase (seller-managed). Falls back to the old
// Sanity catalogue if Supabase is not configured or returns nothing.
export type StoreProduct = {
  _id: string;
  productName: string;
  category?: string;
  description?: string;
  price: number;
  inventory?: number;
  status?: string;
  colors?: string[];
  imageUrl?: string;
  sellerId?: string | null;
  sellerName?: string;
};

type ProductRow = {
  id: string;
  seller_id: string | null;
  seller_name: string;
  name: string;
  category: string;
  description: string;
  price: number;
  inventory: number;
  status: string;
  colors: string[];
  image_url: string | null;
};

function rowToProduct(row: ProductRow): StoreProduct {
  return {
    _id: row.id,
    productName: row.name,
    category: row.category,
    description: row.description,
    price: row.price,
    inventory: row.inventory,
    status: row.status,
    colors: row.colors ?? [],
    imageUrl: row.image_url ?? undefined,
    sellerId: row.seller_id,
    sellerName: row.seller_name,
  };
}

function supabaseUrl() {
  return process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
}

export async function fetchProducts(): Promise<StoreProduct[]> {
  const url = supabaseUrl();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && anonKey) {
    try {
      const response = await fetch(
        `${url}/rest/v1/products?select=*&is_active=eq.true&order=created_at.asc`,
        { headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` }, cache: "no-store" },
      );
      if (response.ok) {
        const rows = (await response.json()) as ProductRow[];
        if (rows.length > 0) return rows.map(rowToProduct);
      }
    } catch {}
  }
  return fetchSanityProducts();
}

export async function fetchProduct(id: string): Promise<StoreProduct | null> {
  const products = await fetchProducts();
  return (
    products.find((p) => p._id === id) ??
    (await fetchSanityProducts()).find((p) => p._id === id) ??
    null
  );
}

async function fetchSanityProducts(): Promise<StoreProduct[]> {
  try {
    const query =
      '*[_type=="product"]{_id,productName,category,description,price,inventory,status,colors,"imageUrl":image.asset->url}';
    const response = await fetch(
      `https://rdfs3q9i.api.sanity.io/v2025-01-17/data/query/production?query=${encodeURIComponent(query)}`,
      { cache: "no-store" },
    );
    if (!response.ok) return [];
    const data = await response.json();
    // Sanity catalogue prices are in rupees; storefront sells in USD.
    return ((data.result ?? []) as StoreProduct[]).map((p) => ({
      ...p,
      price: Math.round((p.price ?? 0) / 83),
    }));
  } catch {
    return [];
  }
}
