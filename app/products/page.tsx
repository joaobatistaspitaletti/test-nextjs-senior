import { getProducts } from "./loader";
import ProductList from "./ProductList";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    q?: string;
  }>;
}) {
  const { page: pageParam, q } = await searchParams;

  const page = Number(pageParam ?? 1);
  const query = q ?? "";

  const products = await getProducts({ page, query });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">
        Produtos
      </h1>

      <ProductList
        products={products}
        page={page}
        query={query}
      />
    </div>
  );
}
