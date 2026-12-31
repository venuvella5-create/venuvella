import { prisma } from "@/lib/db/prisma";

export async function getPublishedProducts(limit = 8) {
  if (!process.env.DATABASE_URL) return [];
  return prisma.product.findMany({ where: { status: "PUBLISHED" }, orderBy: { updatedAt: "desc" }, take: limit, include: { brand: true, images: { orderBy: { position: "asc" }, take: 1 } } });
}


const MAIN_CATEGORIES = ["beauty", "home", "fitness", "style"];

/**
 * Products for the home page "Shop the edit" shelf.
 *
 * 1. Products you marked "Feature on the home page" in the admin.
 * 2. If none are marked (or the database hasn't been updated yet), the
 *    newest products with a picture and a one-line summary, taken evenly
 *    from beauty, home, fitness and style.
 * 3. Otherwise, the most recently updated published products.
 */
export async function getFeaturedProducts(limit = 8) {
  if (!process.env.DATABASE_URL) {
    return [];
  }

  const include = {
    brand: true,
    images: {
      orderBy: { position: "asc" as const },
      take: 1,
    },
  };

  try {
    const featured = await prisma.product.findMany({
      where: { status: "PUBLISHED", featured: true },
      orderBy: { updatedAt: "desc" },
      take: limit,
      include,
    });

    if (featured.length > 0) {
      return featured;
    }
  } catch {
    // The "featured" column doesn't exist yet: use the automatic pick below.
  }

  const perCategory = Math.max(1, Math.floor(limit / MAIN_CATEGORIES.length));
  const picked: Awaited<ReturnType<typeof getPublishedProducts>> = [];
  const used = new Set<string>();

  for (const slug of MAIN_CATEGORIES) {
    const rows = await prisma.product.findMany({
      where: {
        status: "PUBLISHED",
        category: { slug },
        editorialSummary: { not: null },
        images: { some: {} },
      },
      orderBy: { updatedAt: "desc" },
      take: perCategory,
      include,
    });

    for (const row of rows) {
      if (!used.has(row.id)) {
        used.add(row.id);
        picked.push(row as never);
      }
    }
  }

  if (picked.length >= 4) {
    return picked;
  }

  return getPublishedProducts(limit);
}
