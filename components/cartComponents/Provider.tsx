"use client";

import { store } from "@/redux/store";
import { ReactNode, useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { setCart } from "@/redux/cartSlice";
import type { ProductType } from "@/types/productTypes";

function CartInitializer() {
  const dispatch = useDispatch();

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("cart");

      if (savedCart) {
        const parsedCart: ProductType[] = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          dispatch(setCart(parsedCart));
        }
      }
    } catch (error) {
      console.error("Error loading cart:", error);
    }
  }, [dispatch]);

  return null;
}

function ProviderStore({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <CartInitializer />
      {children}
    </Provider>
  );
}

export default ProviderStore;
