"use client";

import { HiOutlineShoppingCart } from "react-icons/hi";
import { RxHamburgerMenu } from "react-icons/rx";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";
import { useEffect, useState } from "react";
import AuthButtons from "../authComponents/AuthButtons";
import MobileSidebar from "./MobileSidebar";
import { navLinks } from "@/types/productTypes";
import SearchBox from "./SearchBox";
import { LiaUserCircle } from "react-icons/lia";
import ProfileModal from "./ProfileModal";

interface HeaderProps {
  user: {
    id: string;
    email?: string;
    fullName: string;
  } | null;
}

function Header({ user }: HeaderProps) {
  const [isToggle, setIsToggle] = useState<boolean>(false);
  const [showProfile, setShowProfile] = useState(false);
  const pathName = usePathname();
  const { cart } = useAppSelector((state) => state.cart);

  const handleClick = () => {
    setIsToggle(true);
  };

  const handleProfile = () => {
    setShowProfile((prev) => !prev);
  };

  const isLoggedIn = user ? true : false;

  const isActive = (href: string) =>
    href === "/" ? pathName === "/" : pathName.startsWith(href);

  const closeMenu = () => setIsToggle(false);

  useEffect(() => {
    if (!isToggle) return;

    const close = () => setIsToggle(false);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const desktop = window.matchMedia("(min-width: 640px)");
    const handleResize = (e: MediaQueryListEvent) => {
      if (e.matches) close();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", close);
    desktop.addEventListener("change", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", close);
      desktop.removeEventListener("change", handleResize);
    };
  }, [isToggle]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/40 bg-slate-50/75 shadow-sm shadow-indigo-900/5 backdrop-blur-xl backdrop-saturate-150">
        <nav className="container mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-2 sm:px-4 lg:px-6">
          <div className="flex items-center gap-x-8">
            <Link
              href="/"
              className="flex gap-2 text-lg font-extrabold text-sky-600 transition hover:text-sky-700"
            >
              فروشگاه یکتا
            </Link>

            <ul className="hidden sm:flex items-center gap-x-1">
              {navLinks.map((navLink) => (
                <li key={navLink.href}>
                  <Link
                    href={navLink.href}
                    className={`rounded-full px-4 py-1.5 text-sm transition ${
                      isActive(navLink.href)
                        ? "bg-indigo-500/10 font-bold text-sky-600"
                        : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900"
                    }`}
                  >
                    {navLink.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full min-w-0 max-w-md flex-1 px-3">
            <SearchBox />
          </div>

          <div className="flex gap-3 justify-center items-center">
            <Link
              href="/cart"
              aria-label="سبد خرید"
              className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-900/5 hover:text-sky-600"
            >
              <HiOutlineShoppingCart className="text-2xl" />
              {cart.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-sky-500 px-1 text-[11px] font-bold leading-5 text-white shadow-md ring-2 ring-white">
                  {cart.length.toLocaleString("fa-IR")}
                </span>
              )}
            </Link>

            {!isLoggedIn ? (
              <AuthButtons className="hidden sm:flex" />
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={handleProfile}
                  aria-label="نمایش پروفایل"
                  aria-expanded={showProfile}
                  className="rounded-full transition hover:bg-sky-100"
                >
                  <LiaUserCircle className="text-4xl cursor-pointer text-slate-600 hover:text-sky-600" />
                </button>
                {showProfile && user && (
                  <ProfileModal user={user} setShowProfile={setShowProfile} />
                )}
              </div>
            )}

            <button
              type="button"
              onClick={handleClick}
              aria-label="باز کردن فهرست"
              aria-expanded={isToggle}
              aria-controls="mobile-sidebar"
              className="sm:hidden"
            >
              <RxHamburgerMenu className="text-2xl text-slate-600" />
            </button>
          </div>
        </nav>
      </header>

      {/* پس‌زمینه تیره */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-60 bg-slate-900/40 backdrop-blur-sm transition-all duration-300 sm:hidden ${
          isToggle ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* سایدبار موبایل */}
      <MobileSidebar
        loggedIn={isLoggedIn}
        IsSidebar={isToggle}
        setShowSideBar={setIsToggle}
      />
    </>
  );
}

export default Header;
