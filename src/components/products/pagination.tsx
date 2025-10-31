'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Pagination as UIPagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { cn } from '@/lib/utils';

export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  const allPages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const renderPaginationItems = () => {
    if (totalPages <= 5) {
      return allPages.map(page => (
        <PaginationItem key={page}>
          <PaginationLink
            href={createPageURL(page)}
            isActive={currentPage === page}
          >
            {page}
          </PaginationLink>
        </PaginationItem>
      ));
    }

    const pages: (number | string)[] = [];
    if (currentPage <= 3) {
      pages.push(1, 2, 3, '...', totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, '...', totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
    }

    return pages.map((page, index) => (
      <PaginationItem key={`${page}-${index}`}>
        {typeof page === 'string' ? (
          <PaginationEllipsis />
        ) : (
          <PaginationLink
            href={createPageURL(page)}
            isActive={currentPage === page}
          >
            {page}
          </PaginationLink>
        )}
      </PaginationItem>
    ));
  };
  
  if (totalPages <= 1) return null;

  return (
    <UIPagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={createPageURL(currentPage - 1)}
            aria-disabled={currentPage <= 1}
            className={cn(currentPage <= 1 && 'pointer-events-none text-muted-foreground')}
          />
        </PaginationItem>
        {renderPaginationItems()}
        <PaginationItem>
          <PaginationNext
            href={createPageURL(currentPage + 1)}
            aria-disabled={currentPage >= totalPages}
            className={cn(currentPage >= totalPages && 'pointer-events-none text-muted-foreground')}
          />
        </PaginationItem>
      </PaginationContent>
    </UIPagination>
  );
}
