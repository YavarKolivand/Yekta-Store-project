import ShowProducts from "@/components/ShowProducts";
import Link from "next/link";

interface ProductType {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

const getProducts = async (): Promise<ProductType[]> => {
  const res = await fetch("https://fakestoreapi.com/products", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(res.status.toString());
  }

  return res.json();
};

async function Store() {
  const products = await getProducts();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
        {products.map((product, index) => (
            <ShowProducts key={product.id} {...product} index={index} /> 
        ))}
      </div>
    </div>
  );
}

export default Store;
