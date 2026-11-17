"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function Header() {
  const pathName = usePathname();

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
  return (
    <>

      <nav className="px-4 py-4 sm:px-6 md:px-8 lg:px-10 bg-indigo-50">
        <div className="container mx-auto w-full max-w-7xl px-4 flex gap-4">
          {navLinks.map((navLink) => (
            <div key={navLink.href}>
              
                <Link
                  href={navLink.href}
                  className={
                    pathName === navLink.href
                      ? "font-bold text-indigo-600"
                      : "text-slate-500"
                  }
                >
                  {navLink.title}
                </Link>
            </div>
          ))}
        </div>
      </nav>
    </>
  );
}

export default Header;
