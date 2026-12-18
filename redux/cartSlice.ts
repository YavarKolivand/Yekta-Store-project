import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/redux/store";
import { ProductType } from "@/types/productTypes";
import { toast } from "react-toastify";

export interface CartState {
  cart: ProductType[];
}

const saveCart = (cart: ProductType[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("cart", JSON.stringify(cart));
  }
};

const initialState: CartState = {
  cart: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action: PayloadAction<ProductType[]>) => {
      state.cart = action.payload;
    },

    addToCart: (state, action: PayloadAction<Omit<ProductType, "qty">>) => {
      const product = action.payload;
      const existing = state.cart.find((item) => item.id === product.id);

      if (existing) {
        existing.qty += 1;
      } else {
        state.cart.push({ ...product, qty: 1 });
      }

      saveCart(state.cart);
      toast.success("محصول به سبد خرید اضافه شد");
    },

    increment: (state, action: PayloadAction<number>) => {
      const existing = state.cart.find((item) => item.id === action.payload);

      if (existing) {
        existing.qty += 1;
      }

      saveCart(state.cart);
    },

    decrement: (state, action: PayloadAction<number>) => {
      const existing = state.cart.find((item) => item.id === action.payload);

      if (existing && existing.qty > 1) {
        existing.qty -= 1;
      }

      saveCart(state.cart);
    },

    removeProduct: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);

      saveCart(state.cart);
      toast.info("محصول از سبد خرید حذف شد");
    },
  },
});

export const {
  setCart,
  addToCart,
  increment,
  decrement,
  removeProduct,
} = cartSlice.actions;

export const selectCart = (state: RootState) => state.cart.cart;

export default cartSlice.reducer;
