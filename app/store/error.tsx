"use client";

interface ErrorType {
  error: {
    message: string;
  };
  reset: () => void;
}

function ProductsError({ error, reset }: ErrorType) {
  console.log(error.message);

  return (
    <div className="container mx-auto flex min-h-87 w-full max-w-7xl flex-col items-center justify-center px-4 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-4xl">
        ⚠️
      </div>

      <h2 className="mb-3 text-xl font-bold text-gray-800 sm:text-2xl">
        بارگذاری محصولات با مشکل مواجه شد!
      </h2>

      <p className="mb-6 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
        متأسفانه در دریافت اطلاعات محصولات مشکلی پیش آمده است.
        لطفاً اتصال اینترنت خود را بررسی کرده و دوباره تلاش کنید.
      </p>

      <button
        onClick={() => reset()}
        className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-sky-700 active:scale-95"
      >
        تلاش مجدد
      </button>
    </div>
  );
}

export default ProductsError;