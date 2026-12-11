"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  X,
  ChevronDown,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import MobileMenu from "@/components/layouts/MobileMenu";
import MegaMenu from "./MegaMenu";
import { cn } from "@/lib/utils";
import navbarData from "@/data/navbar.json";
import { openLoginModal } from "@/store/slices/authModalSlice";
import { fetchCategories } from "@/store/slices/categoriesSlice";
import { CartDrawer } from "../cart/cart-drawer";
import SearchBar from "./SearchBar";

const CATEGORY_EMOJI: Record<string, string> = {
  dog: "🐕",
  cat: "🐈",
  aquatic: "🐠",
  reptile: "🦎",
  bird: "🦜",
  "small-animal": "🐹",
};

export default function Header() {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.categories.categories);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const [location, setLocation] = useState<string>("Renton, WA 98057");

  const handleAutoDetectLocation = () => {
    setLocation("Detecting...");

    const fetchIpLocation = () => {
      fetch("https://ipapi.co/json/")
        .then((res) => res.json())
        .then((data) => {
          if (data.city && data.postal) {
            const locText = `Deliver to ${data.city} ${data.postal}`;
            setLocation(locText);
            localStorage.setItem("delivery_location", locText);
          } else if (data.city) {
            const locText = `Deliver to ${data.city}`;
            setLocation(locText);
            localStorage.setItem("delivery_location", locText);
          } else {
            setLocation("Seattle 98101");
            localStorage.setItem("delivery_location", "Seattle 98101");
          }
        })
        .catch((err) => {
          console.error("IP Geolocation failed:", err);
          setLocation("Seattle 98101");
          localStorage.setItem("delivery_location", "Seattle 98101");
        });
    };

    if (typeof window !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`)
            .then((res) => res.json())
            .then((data) => {
              const address = data.address || {};
              const city = address.city || address.town || address.village || address.suburb || "";
              const postcode = address.postcode || "";
              if (city && postcode) {
                const locText = `Deliver to ${city} ${postcode}`;
                setLocation(locText);
                localStorage.setItem("delivery_location", locText);
              } else if (city) {
                const locText = `Deliver to ${city}`;
                setLocation(locText);
                localStorage.setItem("delivery_location", locText);
              } else {
                fetchIpLocation();
              }
            })
            .catch(() => {
              fetchIpLocation();
            });
        },
        (error) => {
          fetchIpLocation();
        },
        { timeout: 5000 }
      );
    } else {
      fetchIpLocation();
    }
  };

  // Load location from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLocation = localStorage.getItem("delivery_location");
      if (savedLocation) {
        setLocation(savedLocation);
      }
    }
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setActiveDropdown(null);
    setActiveSubmenu(null);
  }

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (activeDropdown && !target.closest(".nav-dropdown-container")) {
        setActiveDropdown(null);
        setActiveSubmenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [activeDropdown]);

  const cartCount = useAppSelector((state) => state.cart.items.length);
  const wishlistCount = useAppSelector(
    (state) => state.wishlist.productIds.length,
  );
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const shouldShowAccount = isAuthenticated;
  const accountLink = user?.role === "admin" ? "/admin" : "/account";
  const selectedCategory = useAppSelector((state) => state.filters.category);

  const isHome = pathname === "/";
  const isShopHero = pathname === "/shop"; // transparent overlay on shop page too
  const isAboutUs = pathname === "/about";
  const isContactUs = pathname === "/contact-us";
  const isEventCalendar = pathname === "/event-calendar";
  const isGallery = pathname === "/gallery";
  const isGiftCards = pathname === "/gift-cards";
  const isFlyers = pathname === "/flyers";
  const isServiceDetail = pathname ? pathname === "/services" || pathname.startsWith("/services/") : false;
  const isBrandsPage =
    pathname === "/brands" ||
    (pathname ? pathname.startsWith("/brands/") : false);
  const isArrivals =
    pathname === "/arrivals" ||
    (pathname ? pathname.startsWith("/arrivals/") : false);
  const isBlogs =
    pathname === "/blogs" ||
    (pathname ? pathname.startsWith("/blogs/") : false);
  const isSierraEdu =
    pathname === "/sierra-edu" ||
    pathname === "/education" ||
    (pathname
      ? pathname.startsWith("/edu/") ||
      pathname.startsWith("/education/") ||
      pathname.startsWith("/sierra-edu/")
      : false);
  const isSpecialOrderAnimals = pathname === "/special-order-animals";
  const isAquaJetSystem = pathname === "/about-aqua-jet-water-cleaning-system";
  const isCoupons = pathname === "/coupons";
  const isPolicies = pathname === "/policies" || pathname === "/return-policy" || pathname === "/shipping";
  const isRewards = pathname === "/rewards" || (pathname ? pathname.startsWith("/rewards/") : false);
  const isCustomerStories =
    pathname === "/customer-stories" ||
    (pathname ? pathname.startsWith("/customer-stories/") : false);
  const isFaq = pathname === "/faqs" || (pathname ? pathname.startsWith("/faqs") : false);
  const isServiceAreas =
    pathname === "/service-areas" ||
    (pathname ? pathname.startsWith("/service-areas/") : false);

  const isTransparentPage =
    isHome ||
    isShopHero ||
    isAboutUs ||
    isContactUs ||
    isEventCalendar ||
    isServiceDetail ||
    isGallery ||
    isGiftCards ||
    isFlyers ||
    isBrandsPage ||
    isArrivals ||
    isBlogs ||
    isSierraEdu ||
    isSpecialOrderAnimals ||
    isAquaJetSystem ||
    isCoupons ||
    isPolicies ||
    isRewards ||
    isCustomerStories ||
    isFaq ||
    isServiceAreas;

  // Check scroll position to handle floating-to-sticky transitions
  useEffect(() => {
    if (!isTransparentPage) {
      setScrolled(false);
      return;
    }

    const handleScroll = () => {
      window.scrollY > 20 ? setScrolled(true) : setScrolled(false);
    };

    // Run once on mount to handle pre-scrolled page loads
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, isTransparentPage]);

  // Determine if header should have a solid background or be transparent overlay
  const showSolidBackground = !isTransparentPage || scrolled || searchOpen;

  const isDarkTransparentPage = false;
  const useWhiteText = showSolidBackground || isServiceDetail;

  return (
    <>
      {/* ════════════════════════════════════════════════════
          MOBILE HEADER  (hidden on lg+)
          Layout: [hamburger] [centered logo] [cart]
      ════════════════════════════════════════════════════ */}
      <header className="z-50 fixed top-0 inset-x-0 bg-[#005AA9] shadow-md border-b border-[#004b8d] lg:hidden font-lato w-full">
        {/* Holiday Store Hours Announcement Topbar */}
        <div className="bg-gradient-to-r from-[#991B1B] via-[#B91C1C] to-[#166534] text-white text-[10px] sm:text-xs font-semibold px-3 py-1.5 text-center border-b border-amber-300/40 leading-snug">
          <span className="font-extrabold text-amber-200 uppercase tracking-wider mr-1.5">
            Holiday Store Hours:
          </span>
          <span>Dec 24: 11 AM – 4 PM | Dec 25: CLOSED | Dec 31: 11 AM – 4 PM | Jan 1: CLOSED</span>
        </div>

        {/* Row 1: Logo and Search Input, plus Menu and Cart */}
        <div className="flex items-center justify-between px-3 py-2 gap-3">
          {/* Left: Hamburger menu + Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <MobileMenu />
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-white rounded-lg px-2 py-1"
            >
              <Image
                src="/images/logo/logo.png"
                alt="Sierra Fish & Pets"
                width={100}
                height={32}
                priority
                className="h-7 w-auto object-contain rounded-lg"
              />
            </Link>
          </div>

          {/* Right: Search Input + Cart icon */}
          <div className="flex-1 flex items-center gap-1 justify-end">
            <SearchBar className="relative flex-1 max-w-[200px]" />

            <Link
              href={shouldShowAccount ? accountLink : "#"}
              onClick={(e) => {
                if (!shouldShowAccount) {
                  e.preventDefault();
                  dispatch(openLoginModal());
                }
              }}
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15"
              aria-label="Account"
            >
              {shouldShowAccount ? (
                <span className="relative h-7 w-7 overflow-hidden rounded-full border border-white/20 bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={user?.avatar?.url || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"}
                    alt={user?.name || "User"}
                    className="h-full w-full object-cover"
                  />
                </span>
              ) : (
                <User className="h-4.5 w-4.5" />
              )}
            </Link>

            <Link
              href="/cart"
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[8px] font-black text-[#005AA9] shadow-sm">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Row 2: Location Selector */}
        <div className="flex items-center gap-1.5 px-3 py-2 bg-[#004b8d]/50 text-white text-xs border-t border-[#004b8d]/30">
          <MapPin className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
          <span className="text-white/80 truncate max-w-[200px]">
            {location}
          </span>
          <button
            onClick={handleAutoDetectLocation}
            className="flex items-center gap-0.5 text-cyan-300 font-bold hover:underline transition-all cursor-pointer"
          >
            {location === "Renton, WA 98057" ? "Update location" : "Change"}
            <ChevronDown className="h-3 w-3" />
          </button>
        </div>
      </header>

      {/* Mobile Fixed Header Spacer (for Holiday Topbar + Rows 1 & 2) */}
      <div className="lg:hidden h-[132px] sm:h-[124px] w-full shrink-0" aria-hidden="true" />

      {/* Row 3: Horizontal Scrollable Categories (Scrolls naturally with page content on mobile) */}
      <div
        className="lg:hidden bg-white py-2.5 overflow-x-auto scrollbar-none flex items-center gap-6 px-4 border-b border-slate-200 w-full shrink-0 relative z-10"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* For You Tab */}
        <Link
          href="/"
          className="flex flex-col items-center shrink-0 relative pb-1 group"
        >
          <span
            className={cn(
              "text-sm font-bold tracking-wide transition-colors whitespace-nowrap",
              pathname === "/"
                ? "text-[#005AA9]"
                : "text-slate-600 group-hover:text-[#005AA9]",
            )}
          >
            For You
          </span>
          {pathname === "/" && (
            <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#005AA9] rounded-full" />
          )}
        </Link>

        {categories.map((category) => {
          const href = `/shop/${category.slug}`;
          const isActive = pathname?.startsWith("/shop") && selectedCategory === category.slug;
          return (
            <Link
              key={category.id}
              href={href}
              className="flex flex-col items-center shrink-0 relative pb-1 group"
            >
              <span
                className={cn(
                  "text-sm font-bold tracking-wide transition-colors whitespace-nowrap",
                  isActive
                    ? "text-[#005AA9]"
                    : "text-slate-600 group-hover:text-[#005AA9]",
                )}
              >
                {category.name}
              </span>
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#005AA9] rounded-full" />
              )}
            </Link>
          );
        })}
      </div>

      {/* ════════════════════════════════════════════════════
          DESKTOP HEADER  (hidden below lg)
          Layout: [logo] [nav links] [actions]
      ════════════════════════════════════════════════════ */}
      <header
        className={cn(
          "z-50 hidden transition-all duration-300 lg:block font-lato",
          showSolidBackground
            ? "fixed top-0 inset-x-0 bg-[#005AA9] shadow-md border-b border-[#004b8d]"
            : cn(
              "absolute top-0 inset-x-0 bg-transparent border-b",
              isHome || isEventCalendar
                ? "border-slate-200/60"
                : "border-transparent",
            ),
        )}
      >
        {/* Holiday Store Hours Announcement Topbar */}
        <div className="bg-gradient-to-r from-[#991B1B] via-[#B91C1C] to-[#166534] text-white text-xs font-semibold px-4 py-1.5 text-center border-b border-amber-300/40 tracking-wide">
          <span className="font-extrabold text-amber-200 uppercase tracking-wider mr-2">
            Holiday Store Hours Announcement:
          </span>
          <span>
            Dec 24: 11 AM – 4 PM &nbsp;|&nbsp; Dec 25: CLOSED &nbsp;|&nbsp; Dec 31: 11 AM – 4 PM &nbsp;|&nbsp; Jan 1: CLOSED
          </span>
        </div>

        <div className="w-[95%] max-w-[1600px] mx-auto px-4">
          <div className="flex h-25 items-center justify-between gap-4">
            {/* Left — logo */}
            <Link
              href="/"
              className="flex h-16 shrink-0 items-center overflow-visible"
            >
              <Image
                src={
                  showSolidBackground
                    ? "/images/logo/logo.png"
                    : "/images/logo/logo3.png"
                }
                alt="Sierra Fish & Pets"
                width={400}
                height={100}
                priority
                className={cn(
                  "block object-contain object-center transition-all duration-300",
                  showSolidBackground ? "rounded-xl" : "",
                )}
                style={{ width: "260px", height: "auto" }}
              />
            </Link>

            {/* Center — Navigation links */}
            <div className="flex items-center">
              {navbarData.map((item: any) => {
                if (item.type === "megamenu") {
                  return (
                    <React.Fragment key={item.label}>
                      <MegaMenu
                        textClass={
                          useWhiteText ? "text-white" : "text-[#003DA5]"
                        }
                        isOpen={activeDropdown === "shop"}
                        onToggle={() =>
                          setActiveDropdown(
                            activeDropdown === "shop" ? null : "shop",
                          )
                        }
                        onClose={() => setActiveDropdown(null)}
                      />
                      <span
                        className={cn(
                          "mx-2 h-4 w-px transition-colors duration-300",
                          useWhiteText ? "bg-white/20" : "bg-[#003DA5]",
                        )}
                      />
                    </React.Fragment>
                  );
                }

                if (item.type === "link") {
                  const isExternal = item.href?.startsWith("http");
                  return (
                    <Link
                      href={item.href}
                      key={item.label}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className={cn(
                        "relative px-2.5 xl:px-3.5 py-3 text-sm xl:text-base font-semibold tracking-wide whitespace-nowrap transition-colors duration-150 after:absolute after:bottom-0 after:left-2.5 xl:after:left-3.5 after:right-2.5 xl:after:right-3.5 after:h-[2px] after:scale-x-0 after:rounded-full after:bg-cyan-300 after:transition-transform after:duration-200 hover:after:scale-x-100",
                        useWhiteText
                          ? "text-white hover:text-white/80"
                          : "text-black/70 hover:text-[#003DA5]/80",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                }

                if (item.type === "dropdown") {
                  const dropKey = item.label.toLowerCase();
                  return (
                    <div
                      key={item.label}
                      className="relative py-3 px-2.5 xl:px-3.5 nav-dropdown-container"
                    >
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === dropKey ? null : dropKey,
                          )
                        }
                        className={cn(
                          "flex items-center gap-1 text-sm xl:text-base font-semibold tracking-wide whitespace-nowrap transition-colors duration-150 cursor-pointer focus:outline-none",
                          useWhiteText
                            ? "text-white hover:text-white/80"
                            : "text-black/70 hover:text-[#003DA5]/80",
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-200",
                            activeDropdown === dropKey && "rotate-180",
                          )}
                        />
                      </button>

                      {/* Dropdown Menu */}
                      <div
                        className={cn(
                          "absolute top-full left-0 z-50 translate-y-2 rounded-xl bg-white p-2 shadow-xl border border-slate-100 transition-all duration-200 origin-top-left",
                          dropKey === "more"
                            ? "min-w-[140px]"
                            : "min-w-[200px]",
                          activeDropdown === dropKey
                            ? "opacity-100 visible scale-100 pointer-events-auto"
                            : "opacity-0 invisible scale-95 pointer-events-none",
                        )}
                      >
                        {item.menuItems?.map((menuItem: any, idx: number) => {
                          if (menuItem.type === "submenu") {
                            return (
                              <div key={idx} className="relative group/submenu">
                                <div className="flex items-center justify-between rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#005AA9] transition-colors whitespace-nowrap cursor-default select-none">
                                  {menuItem.label}
                                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                                </div>

                                {/* Submenu Panel */}
                                <div
                                  className={cn(
                                    "absolute left-full top-0 z-50 ml-1 rounded-xl bg-white p-2 shadow-2xl border border-slate-100 opacity-0 invisible scale-95 group-hover/submenu:opacity-100 group-hover/submenu:visible group-hover/submenu:scale-100 transition-all duration-150 origin-top-left",
                                    dropKey === "more"
                                      ? "w-[160px] max-w-[170px]"
                                      : "min-w-[240px]",
                                  )}
                                >
                                  {menuItem.submenuItems?.map(
                                    (subItem: any, sIdx: number) => {
                                      const isSierraEdu =
                                        menuItem.label === "Sierra Edu";
                                      const isSubOpen =
                                        activeSubmenu === subItem.label;

                                      return (
                                        <div
                                          key={sIdx}
                                          className="relative group/edu-submenu"
                                        >
                                          {subItem.items ? (
                                            <>
                                              {isSierraEdu ? (
                                                <button
                                                  onClick={(e) => {
                                                    e.stopPropagation();
                                                    setActiveSubmenu(
                                                      isSubOpen
                                                        ? null
                                                        : subItem.label,
                                                    );
                                                  }}
                                                  className="w-full text-left flex items-center justify-between rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#005AA9] transition-colors whitespace-normal break-words leading-snug cursor-pointer select-none focus:outline-none"
                                                >
                                                  {subItem.label}
                                                  <ChevronRight
                                                    className={cn(
                                                      "h-3.5 w-3.5 text-slate-400 transition-transform duration-200 shrink-0 ml-1",
                                                      isSubOpen && "rotate-90",
                                                    )}
                                                  />
                                                </button>
                                              ) : (
                                                <div className="flex items-center justify-between rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#005AA9] transition-colors whitespace-normal break-words leading-snug cursor-default select-none">
                                                  {subItem.label}
                                                  <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0 ml-1" />
                                                </div>
                                              )}

                                              {/* Third Level Submenu */}
                                              <div
                                                className={cn(
                                                  "absolute left-full top-0 z-50 ml-1 rounded-xl bg-white p-2 shadow-2xl border border-slate-100 transition-all duration-150 origin-top-left",
                                                  dropKey === "more"
                                                    ? "w-[170px] max-w-[180px]"
                                                    : "min-w-[220px]",
                                                  isSierraEdu
                                                    ? isSubOpen
                                                      ? "opacity-100 visible scale-100 pointer-events-auto"
                                                      : "opacity-0 invisible scale-95 pointer-events-none"
                                                    : "opacity-0 invisible scale-95 pointer-events-none group-hover/edu-submenu:opacity-100 group-hover/edu-submenu:visible group-hover/edu-submenu:scale-100",
                                                )}
                                              >
                                                {subItem.items.map(
                                                  (
                                                    nestedItem: any,
                                                    nIdx: number,
                                                  ) => (
                                                    <Link
                                                      key={nIdx}
                                                      href={nestedItem.href}
                                                      onClick={() => {
                                                        setActiveDropdown(null);
                                                        setActiveSubmenu(null);
                                                      }}
                                                      className="block rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#005AA9] transition-colors whitespace-normal break-words leading-snug"
                                                    >
                                                      {nestedItem.label}
                                                    </Link>
                                                  ),
                                                )}
                                              </div>
                                            </>
                                          ) : (
                                            <Link
                                              href={subItem.href}
                                              target={subItem.href?.startsWith("http") ? "_blank" : undefined}
                                              rel={subItem.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                                              onClick={() => {
                                                setActiveDropdown(null);
                                                setActiveSubmenu(null);
                                              }}
                                              className="block rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#005AA9] transition-colors whitespace-nowrap"
                                            >
                                              {subItem.label}
                                            </Link>
                                          )}
                                        </div>
                                      );
                                    },
                                  )}
                                </div>
                              </div>
                            );
                          }

                          // Standard Link
                          const isExternal = menuItem.href?.startsWith("http");
                          return (
                            <Link
                              key={idx}
                              href={menuItem.href}
                              target={isExternal ? "_blank" : undefined}
                              rel={isExternal ? "noopener noreferrer" : undefined}
                              onClick={() => setActiveDropdown(null)}
                              className="block rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#005AA9] transition-colors whitespace-nowrap"
                            >
                              {menuItem.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                return null;
              })}
            </div>

            {/* Right — Actions */}
            <div
              className={cn(
                "flex items-center gap-1.5 transition-colors duration-300",
                useWhiteText ? "text-white" : "text-[#003DA5]",
              )}
            >
              {/* Search Toggle */}
              <button
                onClick={() => setSearchOpen((v) => !v)}
                className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/15 focus:outline-none"
                aria-label="Search"
              >
                {searchOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Search className="h-5 w-5" />
                )}
              </button>



              {/* Wishlist */}
              <Link
                href="/account/wishlist"
                className="relative flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/15"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className={cn(
                    "absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-black text-white",
                    showSolidBackground ? "bg-rose-500" : "bg-rose-500"
                  )}>
                    {wishlistCount > 9 ? "9+" : wishlistCount}
                  </span>
                )}
              </Link>



              <CartDrawer />

              {/* Account */}
              {shouldShowAccount ? (
                <Link
                  href={accountLink}
                  className="flex items-center gap-2 px-2.5 py-1 rounded-full transition-colors hover:bg-white/15"
                  aria-label="Account"
                >
                  <div className="relative h-8 w-8 rounded-full overflow-hidden border border-white/20 shrink-0 bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={user?.avatar?.url || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"}
                      alt={user?.name || "User"}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="text-sm font-bold truncate max-w-[120px] hidden sm:inline">
                    {user?.name || "Account"}
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 hidden sm:block" />
                </Link>
              ) : (
                <button
                  onClick={() => dispatch(openLoginModal())}
                  className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/15 cursor-pointer focus:outline-none"
                  aria-label="Account"
                >
                  <User className="h-5 w-5" />
                </button>
              )}

              {/* Theme Toggle */}
            </div>
          </div>
        </div>
      </header>

      {/* Slide-down Search Bar (Unified) */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-[#005AA9] text-white transition-all duration-300 hidden lg:block">
          <div className="container mx-auto px-4 pt-32 pb-16 max-w-6xl">
            {/* Top Row: what are you looking for? / CLOSE ✕ */}
            <div className="flex items-center justify-between mb-8 select-none">
              <span className="text-sm font-extrabold tracking-wide text-white/80 lowercase">
                what are you looking for?
              </span>
              <button
                onClick={() => setSearchOpen(false)}
                className="flex items-center gap-1.5 text-xs font-black tracking-widest text-white hover:opacity-80 transition-opacity uppercase cursor-pointer"
              >
                <span>close</span>
                <span className="text-sm font-bold">✕</span>
              </button>
            </div>

            {/* Input Row with Bottom Border and Search Icon */}
            <SearchBar
              className="relative flex items-center border-b border-white pb-3 w-full"
              inputClassName="w-full bg-transparent text-3xl sm:text-5xl font-normal text-white placeholder:text-white/40 outline-none pr-12 tracking-wide"
              iconClassName="absolute right-1 h-7 w-7 text-white stroke-[1.5px]"
              onClose={() => setSearchOpen(false)}
            />
          </div>
        </div>
      )}


    </>
  );
}
