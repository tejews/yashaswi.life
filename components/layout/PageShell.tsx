import { Footer } from '@/components/layout/Footer';
import Link from 'next/link';
import type { ReactNode } from 'react';

export function SubPageHeader({ title, path }: { title: string; path?: string | undefined }) {
  const links: Array<{ href: string; label: string; active: boolean }> = [
    { href: '/', label: 'Journey', active: path === '/' },
    { href: '/work', label: 'Work', active: path === '/work' },
    { href: '/philosophy', label: 'Philosophy', active: path === '/philosophy' },
    { href: '/colophon', label: 'Colophon', active: path === '/colophon' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8">
      <nav
        className="mx-auto max-w-7xl flex h-16 items-center justify-between"
        aria-label="Sub-page navigation"
      >
        <a
          href="/"
          className="text-headline font-light tracking-tight fg-horizon"
          aria-label="Yashaswi — Home"
        >
          Yashaswi
        </a>
        <div className="flex items-center gap-4 sm:gap-6 font-mono text-sm">
          {links.map((link) => {
            const current = link.active ? { 'aria-current': 'page' as const } : {};
            return (
              <Link
                key={link.href}
                href={link.href}
                {...current}
                className={
                  link.active
                    ? 'fg-thread transition-colors duration-micro'
                    : 'fg-muted hover:fg-thread transition-colors duration-micro'
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <span className="chapter-marker" aria-hidden="true">
          {title}
        </span>
      </nav>
    </header>
  );
}

export function SubPageShell({
  title,
  path,
  children,
}: {
  title: string;
  path?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-void">
      <SubPageHeader title={title} path={path} />
      <main id="main-content" className="pt-16 min-h-screen">
        <div className="container-page py-16 sm:py-24">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
