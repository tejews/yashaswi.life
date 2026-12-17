import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t border-border/50 bg-void/50 backdrop-blur-thread"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <Link
              href="/"
              className="text-title font-light tracking-tight fg-horizon hover:fg-thread transition-colors duration-micro"
            >
              Yashaswi
            </Link>
            <p className="text-sm fg-muted">
              A life told in light — crafted with Three.js, GSAP, and intention
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center justify-center gap-4 md:gap-6"
            aria-label="Footer navigation"
          >
            <Link
              href="mailto:hello@yashaswi.life"
              className="text-sm fg-muted hover:fg-thread transition-colors duration-micro font-mono"
            >
              hello@yashaswi.life
            </Link>
            <Link
              href="https://github.com/yashaswi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm fg-muted hover:fg-thread transition-colors duration-micro font-mono"
              aria-label="GitHub"
            >
              GitHub
            </Link>
            <Link
              href="https://linkedin.com/in/yashaswi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm fg-muted hover:fg-thread transition-colors duration-micro font-mono"
              aria-label="LinkedIn"
            >
              LinkedIn
            </Link>
            <Link
              href="https://twitter.com/yashaswi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm fg-muted hover:fg-thread transition-colors duration-micro font-mono"
              aria-label="Twitter/X"
            >
              Twitter
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="/colophon"
              className="text-sm fg-muted hover:fg-thread transition-colors duration-micro font-mono link-underline"
            >
              Colophon
            </a>
            <span className="text-sm fg-muted font-mono" aria-hidden="true">
              {currentYear}
            </span>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm fg-muted text-center md:text-left">
            Built with Next.js 15, React 19, TypeScript, Tailwind 4, Three.js, GSAP, and Framer
            Motion.
            <br />
            Deployed on Vercel. Fonts: Inter Tight and JetBrains Mono.
          </p>
          <p className="text-sm fg-muted text-center md:text-right font-mono">
            Source available on{' '}
            <a
              href="https://github.com/yashaswi/yashaswi.life"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:fg-thread transition-colors duration-micro underline underline-offset-2"
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
