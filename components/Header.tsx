"use client";

import { HiOutlineShoppingCart } from "react-icons/hi";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";

const navLinks = [
  {
    title: "خانه",
    href: "/",
  },
  {
    title: "فروشگاه",
    href: "/store",
  },
];

function Header() {
  const pathName = usePathname();
  const { cart } = useAppSelector((state) => state.cart);

  const isActive = (href: string) =>
    href === "/" ? pathName === "/" : pathName.startsWith(href);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/40 bg-white/60 shadow-sm shadow-indigo-900/5 backdrop-blur-xl backdrop-saturate-150">
        <nav className="container mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-2 sm:px-4 lg:px-6">
          <div className="flex items-center gap-x-8">
            <Link
              href="/"
              className="text-lg font-extrabold text-indigo-600 transition hover:text-indigo-700"
            >
              فروشگاه یکتا
            </Link>

            <ul className="flex items-center gap-x-1">
              {navLinks.map((navLink) => (
                <li key={navLink.href}>
                  <Link
                    href={navLink.href}
                    className={`rounded-full px-4 py-1.5 text-sm transition ${
                      isActive(navLink.href)
                        ? "bg-indigo-500/10 font-bold text-indigo-600"
                        : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900"
                    }`}
                  >
                    {navLink.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/cart"
            aria-label="سبد خرید"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-900/5 hover:text-indigo-600"
          >
            <HiOutlineShoppingCart className="text-2xl" />
            {cart.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-indigo-500 px-1 text-[11px] font-bold leading-5 text-white shadow-md ring-2 ring-white">
                {cart.length.toLocaleString("fa-IR")}
              </span>
            )}
          </Link>
        </nav>
      </header>
    </>
  );
}

export default Header;