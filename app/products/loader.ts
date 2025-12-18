import 'server-only';

let cachedProducts: any[] = [];

type Params = {
  page: number;
  query: string;
};

const PAGE_SIZE = 10;

export async function getProducts({ page, query }: Params) {
  if (cachedProducts.length) {
    return cachedProducts;
  }

  try {
    const response = await fetch(
      `https://api.escuelajs.co/api/v1/products?offset=${page}&limit=${PAGE_SIZE}&title=${query}`,
      {
        next: { revalidate: 120 },
      },
    );

    console.log('response', response);

    if (!response.ok) {
      console.error(
        'Erro ao buscar produtos',
        response.status,
        response.statusText,
      );
      return [];
    }

    let data: any[] = await response.json();

    if (query) {
      data = data.filter((product) =>
        product.title.toLowerCase().includes(query.toLowerCase()),
      );
    }

    const start = (page - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;

    cachedProducts = data.slice(start, end);

    return cachedProducts;
  } catch (error) {
    console.error('Erro ao buscar produtos', error);
    return [];
  }
}
