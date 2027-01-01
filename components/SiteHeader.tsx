"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useHydrationSafeWishlistSlugs,
  useStore,
} from "@/components/StoreProvider";
import type { JewelryProduct, StoreCategory } from "@/lib/catalog";
import { imageKitLoader, normalizeImageSource } from "@/lib/imagekit";

const ICON_LINK_CLASS =
  "relative rounded-full border border-neutral-300 p-1.5 text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-900 sm:p-2";

const TRADE_SERVICE_LINKS = [
  { label: "Wholesale", href: "/wholesale" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Private label", href: "/private-label" },
  { label: "Custom jewelry", href: "/custom-jewellery-manufacturing" },
  { label: "Manufacturing process", href: "/manufacturing-process" },
  { label: "Export", href: "/export" },
  { label: "Quality & certifications", href: "/quality-certifications" },
];

const TRADE_MENU_LINKS = [
  { label: "Trade Catalogue", href: "/trade-catalogue" },
  { label: "About AURJA", href: "/about" },
];

type HeaderProduct = Pick<JewelryProduct, "name" | "slug" | "images">;

type NavigationData = {
  categories: StoreCategory[];
  bestSellers: HeaderProduct[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStoreCategory(value: unknown): value is StoreCategory {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.slug === "string" &&
    (value.parentId === null || typeof value.parentId === "string")
  );
}

function isHeaderProduct(value: unknown): value is HeaderProduct {
  return (
    isRecord(value) &&
    typeof value.name === "string" &&
    typeof value.slug === "string" &&
    Array.isArray(value.images) &&
    value.images.every((image) => typeof image === "string")
  );
}

function isNavigationData(value: unknown): value is NavigationData {
  return (
    isRecord(value) &&
    Array.isArray(value.categories) &&
    value.categories.every(isStoreCategory) &&
    Array.isArray(value.bestSellers) &&
    value.bestSellers.every(isHeaderProduct)
  );
}

export function SiteHeader({
  categories,
  isAuthenticated,
  isIndiaStorefront,
}: {
  categories: StoreCategory[];
  isAuthenticated: boolean;
  isIndiaStorefront: boolean;
}) {
  const { cartCount } = useStore();
  const wishlistSlugs = useHydrationSafeWishlistSlugs();
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tradeServicesExpanded, setTradeServicesExpanded] = useState(true);
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>(
    null,
  );
  const [navigationCategories, setNavigationCategories] = useState(
    isIndiaStorefront ? categories : [],
  );
  const [navigationBestSellers, setNavigationBestSellers] =
    useState<HeaderProduct[]>([]);
  const [navigationLoaded, setNavigationLoaded] = useState(false);
  const [navigationLoading, setNavigationLoading] = useState(false);
  const [navigationError, setNavigationError] = useState("");
  const navigationRequest = useRef<AbortController | null>(null);
  const overVideo = isHomePage && !isScrolled;
  const iconLinkClass = overVideo
    ? "relative rounded-full border border-white/35 p-1.5 text-white transition-colors hover:border-white hover:bg-white/10 sm:p-2"
    : ICON_LINK_CLASS;
  const topLevelCategories = navigationCategories.filter(
    (category) => !category.parentId,
  );

  async function loadNavigation() {
    if (!isIndiaStorefront) {
      setNavigationLoaded(true);
      return;
    }
    if (navigationLoaded || navigationRequest.current) return;
    const controller = new AbortController();
    navigationRequest.current = controller;
    setNavigationLoading(true);
    setNavigationError("");

    try {
      const response = await fetch("/api/store/navigation", {
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Navigation request failed with HTTP ${response.status}.`);
      }

      const result: unknown = await response.json();
      if (!isNavigationData(result)) {
        throw new Error("Navigation request returned an invalid response.");
      }

      if (result.categories.length > 0) {
        setNavigationCategories(result.categories);
      }
      setNavigationBestSellers(result.bestSellers);
      setNavigationLoaded(true);
    } catch (error) {
      console.error("Navigation data request failed", error);
      setNavigationError(
        "We could not load the latest collection details. Please try again.",
      );
    } finally {
      navigationRequest.current = null;
      setNavigationLoading(false);
    }
  }

  useEffect(() => {
    const updateScrolledState = () => setIsScrolled(window.scrollY > 40);
    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrolledState);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {!isHomePage && (
        <div className="bg-stone-950 px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-amber-100 sm:text-xs">
          {isIndiaStorefront
            ? "Fine jewelry, shaped for stories"
            : "Jewelry manufacturing for jewelers and brands"}
        </div>
      )}
      <header
        className={
          isHomePage
            ? `fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color,color,box-shadow] duration-300 ${
                overVideo
                  ? "border-white/20 bg-stone-950/15 text-white"
                  : "border-amber-900/15 bg-[#f6f0e5]/95 text-neutral-900 shadow-sm"
              }`
            : "sticky top-0 z-20 border-b border-amber-900/15 bg-[#f6f0e5]/95 backdrop-blur"
        }
      >
        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="site-navigation-menu"
            onMouseEnter={() => void loadNavigation()}
            onPointerDown={() => void loadNavigation()}
            onFocus={() => void loadNavigation()}
            onClick={() => {
              setMobileMenuOpen(true);
              void loadNavigation();
            }}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-10 sm:w-10 ${
              overVideo
                ? "border-white/40 text-white hover:border-white hover:bg-white/10"
                : "border-neutral-300 text-neutral-600 hover:border-neutral-900 hover:text-neutral-900"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          <Link
            href="/"
            aria-label="AURJA — home"
            className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1 leading-tight sm:gap-2"
          >
            <Image
              src="/11.png"
              alt="AURJA jewelry brand mark"
              width={40}
              height={40}
              priority
              className={`h-8 w-8 object-contain transition-[filter] duration-300 sm:h-11 sm:w-11 ${
                overVideo ? "[filter:brightness(0)_invert(1)]" : ""
              }`}
            />
            <span>
              <span
                className={`block font-logo text-sm tracking-[0.2em] sm:text-xl sm:tracking-[0.25em] ${
                  overVideo ? "text-white" : "text-kajal"
                }`}
              >
                AURJA
              </span>
              <span
                className={`block text-[7px] uppercase tracking-[0.15em] sm:text-[10px] sm:tracking-[0.2em] ${
                  overVideo ? "text-white/75" : "text-neutral-500"
                }`}
              >
                Fine Jewelry
              </span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
            <Link
              href={
                isIndiaStorefront
                  ? "/wholesale"
                  : "/request-quote#quote-form"
              }
              className={`hidden rounded-full px-3 py-2 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors lg:inline-flex ${
                overVideo
                  ? "text-white hover:bg-white/10"
                  : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
              }`}
            >
              {isIndiaStorefront ? "For Jewelers" : "Request a Quote"}
            </Link>
            {isIndiaStorefront ? (
              <Link href="/search" aria-label="Search" className={iconLinkClass}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-4 w-4 sm:h-5 sm:w-5"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </Link>
            ) : null}

            {isIndiaStorefront ? (
              <Link
                href="/profile"
                aria-label="Profile"
                className={`${iconLinkClass} hidden sm:inline-flex`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-4 w-4 sm:h-5 sm:w-5"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
                </svg>
              </Link>
            ) : null}

            {isIndiaStorefront ? (
              <Link
                href="/wishlist"
                aria-label={`Wishlist, ${wishlistSlugs.length} item${wishlistSlugs.length === 1 ? "" : "s"}`}
                className={`${iconLinkClass} hidden sm:inline-flex`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-4 w-4 sm:h-5 sm:w-5"
                  aria-hidden="true"
                >
                  <path d="M12 20.5c-5.5-4-8.5-7-8.5-10.5a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2c0 3.5-3 6.5-8.5 10.5z" />
                </svg>
                {wishlistSlugs.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-white">
                    {wishlistSlugs.length}
                  </span>
                )}
              </Link>
            ) : null}

            {isIndiaStorefront ? (
              <Link
                href="/cart"
                aria-label={`Cart, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
                className={iconLinkClass}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-4 w-4 sm:h-5 sm:w-5"
                  aria-hidden="true"
                >
                  <path d="M3 4h2l2.2 10.8a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H6" />
                  <path d="M8 11h11.7" />
                  <circle cx="10" cy="20" r="1" />
                  <circle cx="18" cy="20" r="1" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
            ) : null}
          </div>
        </div>
      </header>

      <div
        id="site-navigation-menu"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className={`fixed inset-0 z-[60] transition-[visibility] duration-300 ${
          mobileMenuOpen
            ? "visible pointer-events-auto"
            : "invisible pointer-events-none"
        }`}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 bg-black/35 transition-opacity duration-300 ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isIndiaStorefront ? "Shop Aurja" : "Trade services"}
          className={`absolute inset-y-0 left-0 flex w-full sm:max-w-md flex-col overflow-y-auto bg-cream px-5 pb-8 pt-3 shadow-2xl transition-transform duration-300 ease-out sm:px-8 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-14 items-center justify-between gap-2 border-b border-neutral-200">
            <span className="font-display text-sm font-medium uppercase tracking-[0.25em] text-neutral-900">
              {isIndiaStorefront ? "Shop Aurja" : "Trade services"}
            </span>
            <div className="flex items-center gap-2">
              {isIndiaStorefront ? (
                <div className="flex items-center gap-2 sm:hidden">
                <Link
                  href={isAuthenticated ? "/profile" : "/signup"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="whitespace-nowrap rounded-full border border-neutral-300 px-3 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-900 hover:text-neutral-900"
                >
                  {isAuthenticated ? "Profile" : "Sign up"}
                </Link>
                <Link
                  href="/wishlist"
                  aria-label={`Wishlist, ${wishlistSlugs.length} item${wishlistSlugs.length === 1 ? "" : "s"}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="relative flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition-colors hover:border-neutral-900 hover:text-neutral-900"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M12 20.5c-5.5-4-8.5-7-8.5-10.5a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2c0 3.5-3 6.5-8.5 10.5z" />
                  </svg>
                  {wishlistSlugs.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-white">
                      {wishlistSlugs.length}
                    </span>
                  )}
                </Link>
                </div>
              ) : null}
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          </div>

          <div className="grid gap-6 py-6">
            <div>
              <nav
                aria-label={
                  isIndiaStorefront ? "Shop categories" : "Trade services"
                }
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                  {isIndiaStorefront ? "Explore" : "For jewelers and brands"}
                </p>
                <ul className="divide-y divide-neutral-200">
                  {isIndiaStorefront
                    ? topLevelCategories.map((category) => {
                    const subcategories = navigationCategories.filter(
                      (subcategory) =>
                        subcategory.parentId === category.id,
                    );
                    const hasSubcategories = subcategories.length > 0;
                    const isExpanded = expandedCategoryId === category.id;
                    const subcategoryListId = `category-${category.id}-subcategories`;

                    return (
                      <li key={category.id} className="py-3">
                        {hasSubcategories ? (
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-controls={subcategoryListId}
                            onClick={() =>
                              setExpandedCategoryId(
                                isExpanded ? null : category.id,
                              )
                            }
                            className="flex w-full items-center justify-between gap-3 py-1 text-left font-display text-xl uppercase tracking-[0.04em] text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                          >
                            {category.name}
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              className={`h-5 w-5 shrink-0 transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </button>
                        ) : category.name.toLowerCase() === "collections" ? (
                          <span className="block py-1 font-display text-xl uppercase tracking-[0.04em] text-neutral-900">
                            {category.name}
                          </span>
                        ) : (
                          <Link
                            href={`/${category.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-1 font-display text-xl uppercase tracking-[0.04em] text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                          >
                            {category.name}
                          </Link>
                        )}
                        {hasSubcategories && (
                          <ul
                            id={subcategoryListId}
                            className={`mt-2 grid grid-cols-1 gap-y-3 border-l border-neutral-200 pl-3 ${
                              isExpanded ? "" : "hidden"
                            }`}
                          >
                            {subcategories.map((subcategory) => (
                              <li key={subcategory.id}>
                                <Link
                                  href={`/${subcategory.slug}`}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="text-sm text-neutral-600 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                                >
                                  {subcategory.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                    })
                    : (
                      <>
                        <li className="py-3">
                          <button
                            type="button"
                            aria-expanded={tradeServicesExpanded}
                            aria-controls="trade-service-links"
                            onClick={() =>
                              setTradeServicesExpanded((expanded) => !expanded)
                            }
                            className="flex w-full items-center justify-between py-1 text-left font-display text-xl uppercase tracking-[0.04em] text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                          >
                            Services
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              className={`h-5 w-5 shrink-0 transition-transform ${
                                tradeServicesExpanded ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </button>
                          <ul
                            id="trade-service-links"
                            className={`mt-3 space-y-3 border-l border-neutral-300 pl-4 ${
                              tradeServicesExpanded ? "" : "hidden"
                            }`}
                          >
                            {TRADE_SERVICE_LINKS.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="block text-sm text-neutral-700 transition-colors hover:text-amber-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </li>
                        {TRADE_MENU_LINKS.map((link) => (
                          <li key={link.href} className="py-3">
                            <Link
                              href={link.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-1 font-display text-xl uppercase tracking-[0.04em] text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </>
                    )}
                  {isIndiaStorefront ? (
                    <>
                      <li className="py-3">
                        <Link
                          href="/story"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1 font-display text-xl uppercase tracking-[0.04em] text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          Aurja Story
                        </Link>
                      </li>
                      <li className="py-3">
                        <Link
                          href="/custom-design"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1 font-display text-xl uppercase tracking-[0.04em] text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          Customization
                        </Link>
                      </li>
                      <li className="py-3">
                        <Link
                          href="/wholesale"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1 font-display text-xl uppercase tracking-[0.04em] text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          For Jewelers and Brands
                        </Link>
                      </li>
                    </>
                  ) : null}
                </ul>
              </nav>
            </div>

            {isIndiaStorefront ? (
              <section aria-labelledby="menu-best-sellers">
              <div className="mb-4 flex items-end justify-between gap-4">
                <div>
                  <p
                    id="menu-best-sellers"
                    className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500"
                  >
                    Loved by you our bestsellers
                  </p>
                </div>
              </div>
              {navigationLoading ? (
                <p role="status" className="text-sm text-neutral-600">
                  Loading bestsellers…
                </p>
              ) : null}
              {navigationError ? (
                <div role="alert" className="text-sm text-red-700">
                  <p>{navigationError}</p>
                  <button
                    type="button"
                    onClick={() => void loadNavigation()}
                    className="mt-2 font-medium underline underline-offset-4"
                  >
                    Try again
                  </button>
                </div>
              ) : null}
              <ul className="grid grid-cols-2 gap-1 sm:gap-4">
                {navigationBestSellers.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-100">
                        {product.images[0] ? (
                          <Image
                            src={normalizeImageSource(product.images[0])}
                            loader={imageKitLoader}
                            alt={`${product.name} jewelry`}
                            fill
                            sizes="(min-width: 1024px) 25vw, 45vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <span className="flex h-full items-center justify-center text-xs text-neutral-400">
                            Image unavailable
                          </span>
                        )}
                        <span className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/80 via-black/45 to-transparent px-3 pb-3 pt-8 text-sm font-medium leading-snug text-white sm:block">
                          {product.name}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              </section>
            ) : (
              <section className="border border-stone-300 bg-white p-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-amber-700">
                  Start a conversation
                </p>
                <h2 className="mt-2 font-display text-xl text-stone-900">
                  Have a jewelry brief?
                </h2>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Share your design, quantity and market requirements with our
                  team.
                </p>
                <Link
                  href="/request-quote#quote-form"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-stone-900 px-6 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/60"
                >
                  Request a quote
                </Link>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
