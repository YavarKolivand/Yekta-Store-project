"use client";

import { FiTruck } from "react-icons/fi";
import { useAppSelector } from "@/redux/hooks";

import EmptyCart from "@/components/cartComponents/EmptyCart";
import CartItem from "@/components/cartComponents/CartItem";
import DiscountBox from "@/components/cartComponents/DiscountBox";

const CURRENCY = " تومان";

const numberFmt = new Intl.NumberFormat("fa-IR");
const moneyFmt = new Intl.NumberFormat("fa-IR", {
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});

const fa = (n: number) => numberFmt.format(n);
const faMoney = (n: number) => moneyFmt.format(n);

/* ───────────── مراحل خرید ───────────── */

// const STEPS = ["سبد خرید", "اطلاعات ارسال", "پرداخت"];

// const CheckoutSteps = memo(function CheckoutSteps() {
//   return (
//     <ol className="mb-6 flex items-center gap-2 text-xs sm:text-sm" aria-label="مراحل خرید">
//       {STEPS.map((label, i) => {
//         const active = i === 0;
//         return (
//           <li key={label} className="flex items-center gap-2">
//             <span
//               className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
//                 active ? "bg-sky-500 text-white" : "bg-slate-200 text-slate-500"
//               }`}
//             >
//               {fa(i + 1)}
//             </span>
//             <span className={active ? "font-bold text-sky-700" : "text-slate-400"}>{label}</span>
//             {i < STEPS.length - 1 && <span className="mx-1 h-px w-6 bg-slate-300 sm:w-10" />}
//           </li>
//         );
//       })}
//     </ol>
//   );
// });


function ShoppingCart() {
  const { cart } = useAppSelector((state) => state.cart);
  const { percentage } = useAppSelector((state) => state.discounts);

  const discountFunction = (totalPrice: number) => {
    const discount = (totalPrice * percentage) / 100;
    const totalWithDiscount = totalPrice - discount;

    return totalWithDiscount;
  };

  if (cart.length === 0) return <EmptyCart />;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:py-8">
      <div className="mb-6 flex items-center gap-3">
        <h1 className="text-xl font-extrabold text-slate-800 sm:text-2xl">
          سبد خرید
        </h1>
        <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-600">
          {fa(cart.length)} کالا
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <CartItem />
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-4 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-sky-100 bg-sky-50 px-5 py-4">
                <h3 className="text-sm font-bold text-sky-800">خلاصه سفارش</h3>
              </div>

              <div className="space-y-3 px-5 py-4 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>قیمت کالاها ({fa(cart.length)})</span>
                  <span>
                    {faMoney(
                      cart.reduce((totalValue, productValue) => {
                        return (totalValue +=
                          productValue.price * productValue.qty);
                      }, 0),
                    )}
                    {CURRENCY}
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <FiTruck /> هزینه ارسال
                  </span>
                  <span className="font-semibold text-sky-600">رایگان</span>
                </div>

                <div className="my-1 border-t border-dashed border-slate-200" />

                {percentage === 0 ? (
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">
                      مبلغ قابل پرداخت
                    </span>
                    <span className="text-lg font-extrabold text-slate-900">
                      {faMoney(
                        cart.reduce((totalValue, productValue) => {
                          return (totalValue +=
                            productValue.price * productValue.qty);
                        }, 0),
                      )}
                      <span className="text-xs font-medium text-slate-500">
                        {CURRENCY}
                      </span>
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-amber-400">
                        مبلغ قابل پرداخت با تخفیف {percentage}%
                      </span>
                      <span className="text-lg font-extrabold text-slate-900">
                        {faMoney(
                          discountFunction(
                            cart.reduce((totalValue, productValue) => {
                              return (totalValue +=
                                productValue.price * productValue.qty);
                            }, 0),
                          ),
                        )}
                        <span className="text-xs font-medium text-slate-500">
                          {CURRENCY}
                        </span>
                      </span>
                    </div>
                    <span className="font-semibold text-green-800 text-xs mt-2">
                      سود شما از خرید:{" "}
                      {faMoney(
                        cart.reduce((totalValue, productValue) => {
                          return (totalValue +=
                            productValue.price * productValue.qty);
                        }, 0) -
                          discountFunction(
                            cart.reduce((totalValue, productValue) => {
                              return (totalValue +=
                                productValue.price * productValue.qty);
                            }, 0),
                          ),
                      )}
                      {CURRENCY}
                    </span>
                  </div>
                )}
              </div>

              <div className="px-5 pb-5">
                <button className="w-full rounded-xl bg-sky-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-600 active:scale-[0.99] cursor-pointer">
                  ادامه فرآیند خرید
                </button>
                <p className="mt-3 text-center text-[11px] leading-5 text-slate-400">
                  کالاهای موجود در سبد خرید شما ثبت و رزرو نشده‌اند؛ برای ثبت
                  سفارش مراحل بعدی را تکمیل کنید.
                </p>
              </div>
            </div>
            <DiscountBox />
          </div>
        </aside>
      </div>

      {/* نوار پرداخت موبایل */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div>
            <div className="text-[11px] text-slate-500">مبلغ قابل پرداخت</div>
            <div className="text-base font-extrabold text-slate-900">
              {percentage === 0 ? (
                <span className="text-xs font-medium">
                  {faMoney(
                    cart.reduce((totalValue, productValue) => {
                      return (totalValue +=
                        productValue.price * productValue.qty);
                    }, 0),
                  )}
                  {CURRENCY}
                </span>
              ) : (
                <span className="text-xs font-medium">
                  {faMoney(
                    discountFunction(
                      cart.reduce((totalValue, productValue) => {
                        return (totalValue +=
                          productValue.price * productValue.qty);
                      }, 0),
                    ),
                  )}
                  {CURRENCY}
                </span>
              )}
            </div>
          </div>
          <button className="rounded-xl bg-sky-500 px-6 py-3 text-sm font-bold text-white">
            ادامه خرید
          </button>
        </div>
      </div>
      <div className="h-20 lg:hidden" />
    </section>
  );
}

export default ShoppingCart;
