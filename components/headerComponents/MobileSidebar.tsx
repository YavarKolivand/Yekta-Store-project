import {
  HiOutlineChevronLeft,
  HiOutlineHome,
  HiOutlineShoppingBag,
  HiOutlineShoppingCart,
  HiOutlineX,
} from "react-icons/hi";

import Link from "next/link";
import AuthButtons from "../authComponents/AuthButtons";
import { useAppSelector } from "@/redux/hooks";
import { Dispatch, SetStateAction } from "react";
import { usePathname } from "next/navigation";
import { navLinks } from "@/types/productTypes";


interface SideBarType {
  IsSidebar: boolean;
  setShowSideBar: Dispatch<SetStateAction<boolean>>;
  loggedIn: boolean
}

const mobileLinks = [
  { ...navLinks[0], icon: HiOutlineHome },
  { ...navLinks[1], icon: HiOutlineShoppingBag },
  { title: "سبد خرید", href: "/cart", icon: HiOutlineShoppingCart },
];

function MobileSidebar({IsSidebar, setShowSideBar, loggedIn}: SideBarType) {
  const pathName = usePathname();
  const { cart } = useAppSelector((state) => state.cart);

  const closeMenu = () => setShowSideBar(false);
  const isActive = (href: string) =>
    href === "/" ? pathName === "/" : pathName.startsWith(href);

  const isLoggedIn = loggedIn;

  return (
    <>
      <aside
        id="mobile-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label="فهرست"
        className={`fixed left-0 top-0 z-70 flex h-dvh w-3/4 max-w-xs flex-col rounded-r-3xl bg-white/95 shadow-2xl shadow-sky-900/20 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:hidden ${
          IsSidebar ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/70 px-4">
          <Link
            href="/"
            onClick={closeMenu}
            className="text-xl font-extrabold text-sky-600"
          >
            فروشگاه یکتا
          </Link>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="بستن فهرست"
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition duration-300 hover:rotate-90 hover:bg-slate-900/5 hover:text-slate-900"
          >
            <HiOutlineX className="text-xl" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <ul className="flex flex-col gap-2">
            {mobileLinks.map(({ title, href, icon: Icon }, index) => {
              const active = isActive(href);

              return (
                <li
                  key={href}
                  style={{
                    transitionDelay: IsSidebar
                      ? `${150 + index * 70}ms`
                      : "0ms",
                  }}
                  className={`transition duration-500 motion-reduce:transition-none ${
                    IsSidebar
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-6 opacity-0"
                  }`}
                >
                  <Link
                    href={href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={`group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-all duration-300 active:scale-[0.97] ${
                      active
                        ? "bg-linear-to-l from-sky-500/15 to-sky-500/5 font-bold text-sky-600"
                        : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900"
                    }`}
                  >
                    {/* نشانگر صفحه فعال */}
                    <span
                      className={`absolute right-0 top-1/2 w-1 -translate-y-1/2 rounded-full bg-sky-600 transition-all duration-300 ${
                        active ? "h-6 opacity-100" : "h-0 opacity-0"
                      }`}
                    />
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 ${
                        active
                          ? "bg-sky-600 text-white shadow-md shadow-sky-600/30"
                          : "bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-sky-600"
                      }`}
                    >
                      <Icon className="text-xl" />
                    </span>

                    <span className="flex-1">{title}</span>

                    {href === "/cart" && cart.length > 0 && (
                      <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-linear-to-br from-sky-500 to-violet-500 px-1.5 text-xs font-bold text-white shadow-md shadow-sky-500/30">
                        {cart.length.toLocaleString("fa-IR")}
                      </span>
                    )}

                    <HiOutlineChevronLeft className="text-base opacity-40 transition-transform duration-300 group-hover:-translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {!isLoggedIn && (
          <div className="border-t border-slate-200/70 p-4">
            <p className="mb-3 text-center text-xs text-slate-500">
              برای ادامه خرید وارد حساب خود شوید
            </p>
            <AuthButtons className="flex" onNavigate={closeMenu} />
          </div>
        )}
      </aside>
    </>
  );
}

export default MobileSidebar;
