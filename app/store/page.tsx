import ShowProducts from "@/components/ShowProducts";

function Store() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
        <ShowProducts />
      </div>
    </div>
  );
}

export default Store;
