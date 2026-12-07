import { decrement, increment, removeProduct } from "@/redux/cartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import Image from "next/image";
import { FiPlus, FiMinus, FiTrash2, FiShield } from "react-icons/fi";

const moneyFmt = new Intl.NumberFormat("fa-IR", {
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});

const faMoney = (n: number) => moneyFmt.format(n);

function CartItem() {
  const Cart = useAppSelector((state) => state.cart.cart);
  const dispatch = useAppDispatch();
  
  return (
    <>
      {Cart.map((cart) => (
        <article
          key={cart.id}
          className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-sky-200 hover:shadow-md sm:p-5"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
            <div className="relative mx-auto h-44 w-44 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-sky-100 sm:mx-0 sm:h-36 sm:w-36">
              <Image
                src={cart.image}
                alt={cart.title}
                fill
                sizes="(min-width: 640px) 144px, 176px"
                className="object-contain p-3 transition duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <h2 className="line-clamp-2 text-sm font-bold leading-7 text-slate-800 sm:text-base">
                  {cart.title}
                </h2>
                <button
                  onClick={() => dispatch(removeProduct(cart.id))}
                  aria-label="حذف محصول"
                  title="حذف از سبد خرید"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-rose-400 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <FiTrash2 size={18} />
                </button>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-sky-50 px-2.5 py-1 font-semibold text-sky-700">
                  {cart.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <FiShield className="text-sky-500" /> گارانتی اصالت و سلامت
                  فیزیکی کالا
                </span>
              </div>

              <p
                className="mt-2 line-clamp-2 text-xs leading-6 text-slate-500 sm:text-sm"
                dir="auto"
              >
                {cart.description}
              </p>

              <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-dashed border-slate-200 pt-4">
                <div className="inline-flex items-center rounded-xl border border-sky-200 bg-white shadow-sm">
                  <button
                    onClick={() => dispatch(increment(cart.id))}
                    aria-label="افزایش تعداد"
                    className="flex h-10 w-10 items-center justify-center rounded-r-xl text-sky-600 transition hover:bg-sky-50"
                  >
                    <FiPlus size={18} />
                  </button>
                  <span className="w-10 text-center text-sm font-extrabold text-slate-800">
                    {cart.qty.toLocaleString("fa-IR")}
                  </span>
                  {cart.qty <= 1 ? (
                    <button
                      onClick={() => dispatch(removeProduct(cart.id))}
                      aria-label="حذف محصول"
                      className="flex h-10 w-10 items-center justify-center rounded-l-xl text-sky-600 transition hover:bg-sky-50"
                    >
                      <FiTrash2 size={17} />
                    </button>
                  ) : (
                    <button
                      onClick={() => dispatch(decrement(cart.id))}
                      aria-label="کاهش تعداد"
                      className="flex h-10 w-10 items-center justify-center rounded-l-xl text-sky-600 transition hover:bg-sky-50"
                    >
                      <FiMinus size={18} />
                    </button>
                  )}
                </div>

                <div className="text-left" dir="rtl">
                  <div className="text-xs text-slate-400">
                    {cart.qty.toLocaleString("fa-IR")} × {faMoney(cart.price)}  تومان
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="text-lg font-extrabold text-slate-800 sm:text-xl">
                      {faMoney(cart.price * cart.qty)}
                    </span>
                    <span className="text-xs text-slate-500"> تومان</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </>
  );
}

export default CartItem;
