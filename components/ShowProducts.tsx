import Image from "next/image";
import Link from "next/link";

interface ProductType {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  index: number;
}

async function ShowProducts({ id, image, title, price, index }: ProductType) {
  return (
    <>
      <article className="flex h-full w-full max-w-xs flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
        <Link href={`/store/${id}`}>
          <div className="relative aspect-square w-full bg-white p-4">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 320px"
              loading={index < 4 ? "eager" : "lazy"}
              className="object-contain p-4"
            />
          </div>
          <div className="flex flex-1 flex-col gap-3 border-t border-gray-100 p-4">
            <h3
              title={title}
              className="line-clamp-2 min-h-11 text-sm font-medium leading-snug text-gray-800"
            >
              {title}
            </h3>
            <p className="mt-auto text-base font-bold text-gray-900">
              <span>{price.toLocaleString("fa-IR")}</span>{" "}
              <span className="text-sm font-normal text-gray-500">
                هزار تومان
              </span>
            </p>
          </div>
        </Link>
      </article>
    </>
  );
}

export default ShowProducts;
