import { FiShoppingCart } from "react-icons/fi";
import { memo } from "react";
import Link from "next/link";

const EmptyCart = memo(function EmptyCart() {
  return (
    <section dir="rtl" className="mx-auto w-full max-w-7xl px-4 py-16">
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-sky-200 bg-white py-16 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-50 text-sky-400">
          <FiShoppingCart size={36} />
        </span>
        <h2 className="text-lg font-bold text-slate-700">
          سبد خرید شما خالی است
        </h2>
        <p className="text-sm text-slate-500">
          برای مشاهده محصولات بیشتر به صفحه اصلی فروشگاه بروید.
        </p>
        <Link href="/store" className="mt-2 rounded-xl bg-sky-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-600">
          ادامه خرید
        </Link>
      </div>
    </section>
  );
});

export default EmptyCart;
