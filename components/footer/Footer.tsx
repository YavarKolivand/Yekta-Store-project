import Link from "next/link";

import { FiArrowUpLeft } from "react-icons/fi";
import ContactUs from "./ContactUs";
import TrustUs from "./TrustUs";
import CopyRight from "./CopyRight";

const linksFooter = [
  { title: "صفحه اصلی", href: "/" },
  { title: "داشبورد", href: "/dashboard" },
  { title: "فروشگاه", href: "/store" },
  { title: "سبد خرید", href: "/cart" },
  { title: "درباره ما", href: "/about" },
];

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-linear-to-br from-[#07111f] via-[#0b1830] to-[#102b4c] text-gray-300">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-500/10 blur-[100px]" />

      <div className="container relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 md:grid-cols-3 md:gap-8 lg:py-16">

          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <img
                src="/photos/36e4df7e-5512-40f3-a60d-1beeb94380e2.png"
                alt="لوگوی فروشگاه یکتا"
                className="h-16 w-16 object-contain"
              />

              <div>
                <h2 className="text-xl font-extrabold text-white">
                  فروشگاه یکتا
                </h2>

                <span className="text-xs tracking-widest text-sky-400">
                  YEKTA STORE
                </span>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-7 text-gray-400">
              تجربه‌ای متفاوت از خرید آنلاین؛ انتخابی هوشمندانه، کیفیتی مطمئن و
              خریدی آسان در کنار شما.
            </p>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-medium text-sky-400 transition-colors hover:text-white"
            >
              درباره ما
              <FiArrowUpLeft className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>


          <div>
            <h3 className="mb-6 text-base font-bold text-white">دسترسی سریع</h3>

            <ul className="space-y-4 text-sm">
              {linksFooter.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex w-fit items-center gap-2 transition-colors duration-300 hover:text-sky-400"
                  >
                    <span className="h-1 w-1 rounded-full bg-sky-500/50 transition-all duration-300 group-hover:h-1.5 group-hover:w-1.5 group-hover:bg-sky-400" />

                    <span className="transition-transform duration-300 group-hover:-translate-x-0.75">
                      {item.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* اطلاعات تماس */}
          <ContactUs />
        </div>

        {/* نوار اعتمادسازی */}
        <TrustUs />

        <div className="mt-8 h-px bg-linear-to-l from-transparent via-sky-500/50 to-transparent" />

        {/* کپی‌رایت */}
        <CopyRight />
        
      </div>
    </footer>
  );
}

export default Footer;
