'use client';

import { useState } from 'react';
import { DarkModeToggle } from 'jamstacks';
import { site } from '../lib/site';
import { AwningDivider } from './artwork/dividers';
import { CloseIcon, MenuIcon, PawIcon } from './artwork/icons';
import { SiteLink } from './site-link';

const NAV_ITEMS = [
  { href: '/grooming/', label: 'Grooming' },
  { href: '/puppies/', label: 'Puppies' },
  { href: '/visit/', label: 'Your visit' },
  { href: '/contact/', label: 'Contact' },
] as const;

/**
 * Renders site.name in Bagel Fat One; colours an ampersand marigold if one is present,
 * otherwise renders the name unaccented. Wraps cleanly to two lines for long names at 390px.
 */
function Wordmark({ name }: { name: string }) {
  const ampIndex = name.indexOf('&');
  if (ampIndex === -1) {
    return <span className="font-display-face">{name}</span>;
  }
  const before = name.slice(0, ampIndex);
  const after = name.slice(ampIndex + 1);
  return (
    <span className="font-display-face">
      {before}
      <span className="text-sun [text-shadow:0_1.5px_0_var(--text)]">&amp;</span>
      {after}
    </span>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-40 border-b-[2.5px] border-ink bg-bg">
      <AwningDivider variant="sun" height="thin" />
      <div className="wrap flex items-center justify-between gap-3 py-3 sm:py-3.5">
        <SiteLink
          href="/"
          className="group flex min-w-0 max-w-[16rem] items-center gap-2.5 text-ink no-underline hover:no-underline sm:max-w-[22rem] lg:max-w-[26rem]"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-sun text-sun-ink shadow-[0_2px_0_var(--text)] transition-transform group-hover:-rotate-6"
          >
            <PawIcon className="h-5 w-5" />
          </span>
          <span className="text-lg leading-tight tracking-normal sm:text-2xl">
            <Wordmark name={site.name} />
          </span>
        </SiteLink>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-6 text-[0.98rem] font-bold">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <SiteLink
                  href={item.href}
                  markCurrent="section"
                  className="text-ink hover:text-accent-ink"
                >
                  {item.label}
                </SiteLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <SiteLink href="/contact/" className="button px-4 py-2 text-sm">
              Send an enquiry
            </SiteLink>
            <DarkModeToggle />
          </div>
        </nav>

        {/* Mobile / tablet controls */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <DarkModeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-surface text-ink shadow-[0_2px_0_var(--text)]"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible menu */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Primary mobile"
          className="border-t-2 border-ink bg-surface lg:hidden"
        >
          <div className="wrap flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => (
              <SiteLink
                key={item.href}
                href={item.href}
                markCurrent="section"
                className="rounded-lg px-3 py-2.5 text-base font-bold text-ink hover:bg-tile/50 hover:no-underline"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </SiteLink>
            ))}
            <div className="pt-3">
              <SiteLink
                href="/contact/"
                className="button w-full text-center text-sm"
                onClick={() => setMenuOpen(false)}
              >
                Send an appointment enquiry
              </SiteLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
