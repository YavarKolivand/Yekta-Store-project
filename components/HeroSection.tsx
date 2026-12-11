import Image from "next/image";
import Link from "next/link";

function HeroSection() {
  return (
    <section className="relative mx-auto mt-6 w-full max-w-7xl overflow-hidden rounded-3xl bg-linear-to-l from-sky-100 via-white to-blue-50 px-6 py-12 sm:px-10 lg:px-16 lg:py-16">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

      <div className="relative grid items-center gap-10 md:grid-cols-2">

        {/* Text Content */}
        <div className="order-2 space-y-6 text-center md:order-1 md:text-right">

          <span className="inline-flex items-center rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm font-medium text-sky-600">
            ✨ به فروشگاه یکتا خوش آمدید
          </span>

          <h1 className="text-3xl font-extrabold leading-relaxed text-slate-900 sm:text-4xl lg:text-5xl">
            تجربه‌ای متفاوت از
            <span className="block text-sky-500">
              خرید آنلاین
            </span>
          </h1>

          <p className="max-w-lg leading-8 text-slate-500">
            محصولات کاربردی، انتخاب هوشمندانه و خریدی آسان
            را در فروشگاه یکتا تجربه کنید. کیفیت و رضایت
            شما اولویت ماست.
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <Link
              href="/store"
              className="rounded-xl bg-sky-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sky-500/25 transition duration-300 hover:-translate-y-1 hover:bg-sky-600"
            >
              مشاهده محصولات
              <span className="mr-2">←</span>
            </Link>

            <Link
              href="/about"
              className="rounded-xl border border-sky-200 bg-white px-7 py-3.5 font-semibold text-sky-600 transition hover:bg-sky-50"
            >
              درباره ما
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-5 pt-4 text-sm text-slate-500 md:justify-start">
            <span>✓ خرید آسان</span>
            <span>✓ پشتیبانی مشتریان</span>
            <span>✓ پرداخت امن</span>
          </div>
        </div>

        {/* Visual Content */}
        <div className="relative order-1 flex min-h-64 items-center justify-center md:order-2 md:min-h-96">

          <div className="absolute h-64 w-64 rounded-full bg-sky-200/60 blur-2xl sm:h-80 sm:w-80" />

          <div className="relative flex h-64 w-64 items-center justify-center rounded-[3rem] border border-white/80 bg-linear-to-br from-white to-sky-100 shadow-2xl shadow-sky-300/40 transition duration-700 hover:rotate-2 hover:scale-105 sm:h-80 sm:w-80">

            <div className="absolute -right-5 top-8 rounded-2xl bg-white p-4 text-3xl shadow-lg animate-bounce">
              🛒
            </div>

            <div className="absolute -left-5 bottom-10 rounded-2xl bg-white p-4 text-3xl shadow-lg">
              ✨
            </div>

            <div className="text-center">
              <div className="text-8xl drop-shadow-xl sm:text-9xl">
                🛍️
              </div>
              <p className="mt-4 text-2xl font-extrabold tracking-wide text-sky-600">
                YEKTA
              </p>
              <p className="mt-1 text-sm text-slate-500">
                خریدی آسان، انتخابی هوشمندانه
              </p>
            </div>
          </div>

          <div className="absolute right-0 top-0 h-5 w-5 rounded-full bg-sky-400 blur-sm" />
          <div className="absolute bottom-0 left-8 h-8 w-8 rounded-full bg-blue-300/70 blur-md" />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
