'use client';

import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type MouseEvent } from 'react';
import Link from 'next/link';
import { Building2 } from 'lucide-react';
import { CITY_GUIDES } from '@/data/guides';
import { PROPERTY_TOOLS } from '@/data/tools';
import { ZONES } from '@/data/zones';
import { ThemeToggle } from '@/components/ThemeToggle';

type MenuName = 'tools' | 'explore';

const navLinkClass = 'flex min-h-11 items-center rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-emerald-300';
const navTriggerClass = 'flex min-h-11 cursor-pointer items-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-emerald-300 max-[359px]:px-1 sm:px-3 sm:text-sm';
const dropdownPanelClass = 'fixed left-1/2 top-16 z-50 max-h-[calc(100dvh-4.5rem)] -translate-x-1/2 overflow-y-auto rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur-lg dark:border-slate-700/80 dark:bg-slate-900/95 sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-1 sm:translate-x-0 sm:p-4';

export default function SiteNavigation() {
  const [openMenu, setOpenMenu] = useState<MenuName | null>(null);
  const [pinnedMenu, setPinnedMenu] = useState<MenuName | null>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const toolsTriggerRef = useRef<HTMLButtonElement>(null);
  const exploreTriggerRef = useRef<HTMLButtonElement>(null);
  const toolsOpen = openMenu === 'tools';
  const exploreOpen = openMenu === 'explore';

  function closeMenus() {
    setOpenMenu(null);
    setPinnedMenu(null);
  }

  useEffect(() => {
    function closeOnOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && !navigationRef.current?.contains(event.target)) {
        closeMenus();
      }
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, []);

  function toggleMenu(menu: MenuName) {
    if (openMenu === menu && pinnedMenu === menu) {
      closeMenus();
      return;
    }
    setOpenMenu(menu);
    setPinnedMenu(menu);
  }

  function showMenu(menu: MenuName) {
    setOpenMenu(menu);
    setPinnedMenu(null);
  }

  function handleMenuMouseLeave(menu: MenuName, event: MouseEvent<HTMLDivElement>) {
    if (pinnedMenu !== menu && !event.currentTarget.contains(document.activeElement)) {
      setOpenMenu((current) => current === menu ? null : current);
    }
  }

  function handleNavigationBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      closeMenus();
    }
  }

  function handleNavigationKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Escape' || !openMenu) return;

    event.preventDefault();
    const trigger = openMenu === 'tools' ? toolsTriggerRef.current : exploreTriggerRef.current;
    closeMenus();
    trigger?.focus();
  }

  return (
    <nav
      ref={navigationRef}
      aria-label="Primary navigation"
      onBlur={handleNavigationBlur}
      onKeyDown={handleNavigationKeyDown}
      className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/85"
    >
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-2 px-3 max-[359px]:gap-1 sm:gap-4 sm:px-4">
        <Link href="/" onClick={closeMenus} className="flex shrink-0 items-center gap-2 text-sm font-bold tracking-tight text-slate-900 dark:text-white max-[359px]:text-xs sm:text-base" aria-label="TrueFlatCost home">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
            <Building2 className="h-4 w-4" />
          </span>
          <span>
            TrueFlatCost<span className="text-emerald-600 dark:text-emerald-400">.in</span>
          </span>
        </Link>
        <div className="flex min-w-0 items-center gap-1 text-slate-600 dark:text-slate-300 max-[359px]:gap-0 sm:gap-2">
          <Link href="/" onClick={closeMenus} className={navTriggerClass}>Calculator</Link>
          <div
            className="relative"
            onMouseEnter={() => showMenu('tools')}
            onMouseLeave={(event) => handleMenuMouseLeave('tools', event)}
          >
            <button
              ref={toolsTriggerRef}
              type="button"
              aria-expanded={toolsOpen}
              aria-controls="tools-navigation-panel"
              onClick={() => toggleMenu('tools')}
              className={navTriggerClass}
            >
              Tools <span aria-hidden="true" className="text-[10px]">⌄</span>
            </button>
            <div id="tools-navigation-panel" className={`${toolsOpen ? 'block' : 'hidden'} ${dropdownPanelClass} w-[calc(100vw-2rem)] max-w-sm sm:w-96`} aria-label="Home-buying tools">
              <p className="px-3 pb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Home-buying tools</p>
              <Link href="/tools" onClick={closeMenus} className={`${navLinkClass} font-semibold`}>All planning tools →</Link>
              <Link href="/" onClick={closeMenus} className={navLinkClass}>Flat purchase cost calculator</Link>
              {PROPERTY_TOOLS.map((tool) => (
                <Link key={tool.href} href={tool.href} onClick={closeMenus} className={navLinkClass}>{tool.title}</Link>
              ))}
            </div>
          </div>
          <div
            className="relative"
            onMouseEnter={() => showMenu('explore')}
            onMouseLeave={(event) => handleMenuMouseLeave('explore', event)}
          >
            <button
              ref={exploreTriggerRef}
              type="button"
              aria-expanded={exploreOpen}
              aria-controls="explore-navigation-panel"
              onClick={() => toggleMenu('explore')}
              className={navTriggerClass}
            >
              Explore <span aria-hidden="true" className="text-[10px]">⌄</span>
            </button>
            <div id="explore-navigation-panel" className={`${exploreOpen ? 'block' : 'hidden'} ${dropdownPanelClass} w-[calc(100vw-2rem)] max-w-3xl sm:w-[min(92vw,48rem)]`} aria-label="Guides and other pages">
              <div className="grid gap-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)]">
                <section aria-labelledby="nav-city-guides">
                  <h2 id="nav-city-guides" className="px-3 pb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">City guides</h2>
                  <Link href="/guides" onClick={closeMenus} className={`${navLinkClass} font-semibold`}>All city guides →</Link>
                  <div className="grid grid-cols-2 gap-1">
                    {CITY_GUIDES.map((guide) => (
                      <Link key={guide.citySlug} href={`/guides/${guide.citySlug}`} onClick={closeMenus} className={`${navLinkClass} text-xs`}>
                        {guide.cityName}
                      </Link>
                    ))}
                  </div>
                </section>
                <section aria-labelledby="nav-locality-calculators">
                  <h2 id="nav-locality-calculators" className="px-3 pb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">City &amp; locality calculators</h2>
                  <Link href="/#locality-calculators" onClick={closeMenus} className={`${navLinkClass} font-semibold`}>Browse all localities →</Link>
                  <div className="grid gap-1 sm:grid-cols-2">
                    {ZONES.map((zone) => (
                      <Link key={zone.id} href={`/${zone.citySlug}/${zone.localitySlug}`} onClick={closeMenus} className={`${navLinkClass} break-words text-xs leading-5`}>
                        {zone.name}
                      </Link>
                    ))}
                  </div>
                </section>
              </div>
              <div className="mt-4 flex flex-wrap gap-1 border-t border-slate-200 pt-3 dark:border-slate-800">
                <Link href="/about" onClick={closeMenus} className={navLinkClass}>About</Link>
                <Link href="/feedback" onClick={closeMenus} className={navLinkClass}>Feedback</Link>
                <Link href="/privacy-policy" onClick={closeMenus} className={navLinkClass}>Privacy policy</Link>
                <Link href="/disclaimer" onClick={closeMenus} className={navLinkClass}>Disclaimer</Link>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
