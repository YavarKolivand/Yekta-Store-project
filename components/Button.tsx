"use client"

import { addToCart } from "@/redux/cartSlice";
import { useAppDispatch } from "@/redux/hooks";

interface ProductType {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  qty: number;
}

interface ButtonType {
  buttonText: string;
  onclick: ProductType;
}

function Button({ buttonText, onclick }: ButtonType) {
  const dispatch = useAppDispatch();
  return (
    <>
      <button
        onClick={() => dispatch(addToCart(onclick))}
        className="bg-sky-600 text-white py-1 px-2 md:py-2 md:px-4 text-xs md:text-lg font-bold border-2 border-sky-500 rounded-lg cursor-pointer hover:bg-sky-500 transition"
      >
        {buttonText}
      </button>
    </>
  );
}

export default Button;
