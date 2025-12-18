"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Skeleton } from "../ui/skeleton";

type Product = {
  id: number;
  title: string;
  price: number;
};

export default function ProductList({
  products,
  page,
  query,
}: {
  products: Product[];
  page: number;
  query: string;
}) {
  const router = useRouter();

  const [items, setItems] = useState(products);
  const [search, setSearch] = useState(query);
  const [isPending, startTransition] = useTransition();


  useEffect(() => {
    setItems(products);
  }, []);

  function handleSearch() {
    startTransition(() => {
      router.push(
        `/products?q=${search}&page=1`
      );
    });
  }

  function goToPage(p: number) {
    startTransition(() => {
      router.push(
        `/products?q=${search}&page=${p}`
      );
    });
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>
          Lista de Produtos
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Busca */}
        <div className="flex gap-2">
          <Input
            placeholder="Buscar produto..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
          <Button onClick={handleSearch}>
            Buscar
          </Button>
        </div>


        {isPending && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-3/6" />
          </div>
        )}


        <ul className="space-y-2">
          {items.map((product, index) => (
            <li
              key={index}
              className="border rounded px-3 py-2 text-sm"
            >
              {product.title} — R$ {product.price}
            </li>
          ))}
        </ul>


        <div className="flex justify-between pt-4">
          <Button
            variant="outline"
            disabled={page <= 1}
            onClick={() =>
              goToPage(page - 1)
            }
          >
            Anterior
          </Button>

          <Button
            onClick={() =>
              goToPage(page + 1)
            }
          >
            Próximo
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
