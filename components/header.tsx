"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ThemeToggleButton4 } from "@/components/ui/theme-toggle-button4";
import { SimpleStaggeredMenu } from "./SimpleStaggeredMenu";
import ElasticLine from "@/components/fancy/physics/elastic-line";
import { cn } from "@/lib/utils";
import { useHeroNav } from "@/lib/hero-nav-context";
import { locations, socialLinks } from "@/lib/contact-info";

const navItems = [
  { name: "About", href: "/about" },
  { name: "Experience", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Services", href: "/services" },
  { name: "Partners", href: "/partners" },
  { name: "Contact", href: "/contact" },
];

const socialItems = socialLinks.map((s) => ({ label: s.label, link: s.href }));

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { navRevealed } = useHeroNav();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the menu on route changes (e.g. navigating to /contact).
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Convert navItems to StaggeredMenu format
  const staggeredMenuItems = navItems.map((item) => ({
    label: item.name,
    link: item.href,
    ariaLabel: `Navigate to ${item.name} section`,
  }));

  const navVisibilityClasses = cn(
    "transition-opacity duration-500",
    navRevealed ? "opacity-100" : "opacity-0 pointer-events-none"
  );

  return (
    <>
      <header
        className={cn(
          `fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
            isScrolled
              ? "backdrop-blur-md py-3 shadow-sm"
              : "py-5"
          }`,
          navVisibilityClasses
        )}
      >
        <div className="mx-auto w-full max-w-6xl flex items-center justify-between px-4 md:px-6">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 sm:gap-3 z-50">
              <span className="text-xl font-heading font-semibold text-primary">DN</span>
          </a>

          <div className="flex items-center gap-3 z-50">
            <ThemeToggleButton4 className="h-9 w-9 border border-border hover:bg-accent" />
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="staggered-menu-panel"
              className="inline-flex items-center gap-2.5 rounded-full bg-foreground text-background px-4 py-2.5 text-sm font-medium leading-none transition-transform active:scale-95"
            >
              {menuOpen ? "Close" : "Menu"}
              <span className="relative inline-flex h-[10px] w-[16px] flex-col justify-between shrink-0" aria-hidden="true">
                <span
                  className={cn(
                    "block h-[2px] w-full origin-center rounded-full bg-current transition-transform duration-300",
                    menuOpen && "translate-y-[4px] rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "block h-[2px] w-full origin-center rounded-full bg-current transition-transform duration-300",
                    menuOpen && "-translate-y-[4px] -rotate-45"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
        {/* Elastic line divider below header */}
        <div className="absolute bottom-0 left-0 right-0 h-1 text-border overflow-visible border-0 bg-transparent outline-none pointer-events-auto" aria-hidden style={{ border: 'none', boxShadow: 'none' }}>
          <ElasticLine isVertical={false} strokeWidth={1} className="text-border" />
        </div>
      </header>

      {/* Slide-out navigation panel, triggered by the Menu button above */}
      <div className={navVisibilityClasses}>
        <SimpleStaggeredMenu
          // @ts-expect-error - StaggeredMenu items prop type not defined
          items={staggeredMenuItems}
          // @ts-expect-error - StaggeredMenu socialItems prop type not defined
          socialItems={socialItems}
          displaySocials={true}
          // @ts-expect-error - StaggeredMenu locations prop type not defined
          locations={locations}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />
      </div>
    </>
  );
}
