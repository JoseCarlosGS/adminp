import { getProducts } from '@/app/lib/actions';
import ProductsTable from '@/components/products/products-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CreateProduct } from '@/components/products/buttons';
import Pagination from '@/components/products/pagination';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams?: {
    query?: string;
    page?: string;
  };
}) {
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const itemsPerPage = 5;

  const { products, totalPages } = await getProducts(query, currentPage, itemsPerPage);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Productos</h1>
        <p className="text-muted-foreground">
          Añade, edita y elimina productos de tu inventario.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Productos</CardTitle>
          <CardDescription>
            Listado de todos los productos disponibles.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center justify-between gap-2">
            <form className="w-full sm:w-1/2 md:w-1/3">
              <Input
                placeholder="Buscar por nombre o categoría..."
                defaultValue={query}
                name="query"
              />
            </form>
            <CreateProduct />
          </div>
          <Suspense fallback={<TableSkeleton />}>
            <ProductsTable products={products} />
          </Suspense>
          <div className="mt-6 flex justify-center">
            <Pagination totalPages={totalPages} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-[50px] w-full" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
    </div>
  );
}
