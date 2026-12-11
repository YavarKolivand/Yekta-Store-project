"use client"

import { addToCart } from "@/redux/cartSlice";
import { useAppDispatch } from "@/redux/hooks";
import { ProductType } from "@/types/productTypes";


interface ButtonType {
  buttonText: string;
  onclick: ProductType;
}

function Button({ buttonText, onclick }: ButtonType) {
  const dispatch = useAppDispatch();
  return (
    <>
      <button
        onClick={() => {
          dispatch(addToCart(onclick));
        }}
        className="bg-sky-500 text-white py-1 px-2 md:px-4 text-xs md:text-lg font-semibold border-2 border-sky-500 rounded-lg cursor-pointer hover:bg-sky-600 duration-300 transition"
      >
        {buttonText}
      </button>
    </>
  );
}

export default Button;
