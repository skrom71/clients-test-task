'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="border-b">
      <div className="container mx-auto px-4">
        <div className="flex gap-4">
          <Link href="/clients">
            <Button
              variant={pathname === '/clients' ? 'default' : 'ghost'}
              className="rounded-none"
            >
              Клієнти
            </Button>
          </Link>
          <Link href="/deals">
            <Button
              variant={pathname === '/deals' ? 'default' : 'ghost'}
              className="rounded-none"
            >
              Угоди
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

