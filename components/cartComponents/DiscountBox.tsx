"use client";

import { addPercentage, discountsFetch } from "@/redux/discountSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect, useState } from "react";
import { FiTag } from "react-icons/fi";
import { toast } from "react-toastify";

function DiscountBox() {
  const [discountCode, setDiscountCode] = useState<string>("");
  const { discounts } = useAppSelector((state) => state.discounts);

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(discountsFetch());
  }, [dispatch]);

  const discountSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const existing = discounts.find((discount)=> discount.code === discountCode);

    if(existing){
      dispatch(addPercentage(existing.percentage))
    }else{
      toast.error("کد تخفیف نامعتبر است.")
    }
  };

  return (
    <>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <label
          htmlFor="discount-code"
          className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-600"
        >
          <FiTag className="text-sky-500" />
        </label>

        <form onSubmit={discountSubmit} className="flex gap-2">
          <input
            onChange={(e) => setDiscountCode(e.target.value)}
            id="discount-code"
            type="text"
            placeholder="کد تخفیف را وارد کنید"
            autoComplete="off"
            className="min-w-0 flex-1 rounded-xl border bg-slate-50 px-3 py-2.5 text-sm outline-none transition placeholder:text-right focus:bg-white focus:ring-2"
          />
          <button
            type="submit"
            className="rounded-xl bg-sky-600 px-4 text-sm font-semibold text-white transition hover:bg-sky-700 active:scale-[0.98]"
          >
            اعمال
          </button>
        </form>

        {/* {error && (
            <p role="alert" className="mt-2 text-xs font-medium text-rose-500">
              {error}
            </p>
          )} */}
      </div>
    </>
  );
}

export default DiscountBox;
