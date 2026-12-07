"use client";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { productsFetch } from "@/redux/productsSlice";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { TfiArrowCircleLeft, TfiArrowCircleRight } from "react-icons/tfi";

function Pagination() {
  const search = useSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const pageNumber = useAppSelector((state) => state.products.value);

  const page = Number(search.get("_page") ?? 1);
  const perPage = Number(search.get("_per_page") ?? 8);

  const totalPages = pageNumber?.pages ?? 1;

  useEffect(() => {
    dispatch(productsFetch({ page, perPage }));
  }, [dispatch, page, perPage]);

  const handlePaginate = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;

    const params = new URLSearchParams(search.toString());

    params.set("_page", String(newPage));
    params.set("_per_page", String(perPage));

    router.push(`/store?${params.toString()}`, {
      scroll: false,
    });
  };

  const visiblePages = [
    Math.max(2, Math.min(page + 1, totalPages)),
    Math.max(1, Math.min(page, totalPages - 1)),
  ];

  return (
    <div className="container mx-auto max-w-full py-3 bg-gray-50 mt-5 rounded-xl">
      <div className="flex gap-3 items-center justify-center px-2 sm:px-4 md:px-6">
        <button
          onClick={() => handlePaginate(page + 1)}
          disabled={page >= totalPages}
          className="disabled:opacity-40"
        >
          <TfiArrowCircleRight className="text-gray-400 text-2xl hover:text-gray-600 hover:scale-105 cursor-pointer transition" />
        </button>

        {visiblePages.map((pageNumber) => (
          <button
            key={pageNumber}
            onClick={() => handlePaginate(pageNumber)}
            className={`w-9 h-9 rounded-xl transition ${
              page === pageNumber
                ? "bg-sky-400 text-white"
                : "bg-white text-gray-600 hover:bg-purple-100"
            }`}
          >
            {pageNumber.toLocaleString("fa-IR")}
          </button>
        ))}

        <button
          onClick={() => handlePaginate(page - 1)}
          disabled={page <= 1}
          className="disabled:opacity-40"
        >
          <TfiArrowCircleLeft className="text-gray-400 text-2xl hover:text-gray-600 hover:scale-105 cursor-pointer transition" />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
