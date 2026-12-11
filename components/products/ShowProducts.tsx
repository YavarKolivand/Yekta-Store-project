"use client";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { productsFetch } from "@/redux/productsSlice";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

const CURRENCY = " تومان";

const moneyFmt = new Intl.NumberFormat("fa-IR", {
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});

const faMoney = (n: number) => moneyFmt.format(n);

function ShowProducts() {
  const products = useAppSelector((state) => state.products.value);
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const title = searchParams.get("title:contains") || "";
  const page = Number(searchParams.get("_page") || 1);
  const perPage = Number(searchParams.get("_per_page") || 8);

  useEffect(() => {
    dispatch(
      productsFetch({
        page,
        perPage,
        title
      }),
    );
  }, [dispatch, page, perPage, title]);

  return (
    <>
      {products?.data.map((product, index) => (
        <article
          key={product.id}
          className="flex h-full w-full max-w-xs flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <Link href={`/store/${product.id}`}>
            <div className="relative aspect-square w-full bg-white p-4">
              <Image
                src={product.image}
                alt=" عکس محصول"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 320px"
                loading={index < 4 ? "eager" : "lazy"}
                className="object-contain p-4"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 border-t border-gray-100 p-4">
              <h3
                title={product.title}
                className="line-clamp-2 min-h-11 text-sm font-medium leading-snug text-gray-800"
              >
                {product.title}
              </h3>
              <p className="mt-auto text-base font-bold text-gray-900">
                <span>{faMoney(product.price)}</span>
                <span className="text-sm font-normal text-gray-500">
                  {CURRENCY}
                </span>
              </p>
            </div>
          </Link>
        </article>
      ))}
    </>
  );
}

export default ShowProducts;
