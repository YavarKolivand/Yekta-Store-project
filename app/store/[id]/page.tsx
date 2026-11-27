import Button from "@/components/Button";
import Image from "next/image";

interface ProductType {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  qty: number
}

type ParamsType = {
  params: Promise<{
    id: string;
  }>;
};

const getSingleProduct = async (id: string): Promise<ProductType> => {
  const res = await fetch(`http://localhost:3001/products/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch product ${id} (status ${res.status})`);
  }

  return res.json();
};

async function SingleProduct({ params }: ParamsType) {
  const { id } = await params;
  const product = await getSingleProduct(id);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:py-8">
      <section className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-md sm:p-6 md:grid-cols-3 md:gap-8 lg:p-10">
        <div className="relative mx-auto aspect-square w-full max-w-sm rounded-2xl bg-white md:col-span-1 md:max-w-none">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            loading="eager"
            className="object-contain p-4"
          />
        </div>

        <div className="flex flex-col justify-center gap-6 text-slate-600 md:col-span-2">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold">
              دسته‌بندی: <span className="font-normal">{product.category}</span>
            </p>
            <h1 className="text-xl font-bold leading-snug text-slate-800 sm:text-2xl">
              {product.title}
            </h1>
            <p className="text-sm leading-7">{product.description}</p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <p className="text-sm font-bold">
              قیمت محصول:{" "}
              <span>{product.price.toLocaleString("fa-IR")} هزار تومان</span>
            </p>
            <Button buttonText="افزودن به سبد خرید" onclick={product} />
          </div>
        </div>
      </section>
    </main>
  );
}

export default SingleProduct;