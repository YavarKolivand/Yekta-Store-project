import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/redux/store";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  qty: number;
}

export interface CartState {
  cart: Product[];
}

const saveCart = (cart:  Product[]) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const getCart = () => {
  const cart =  localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : []; 
};

const initialState: CartState = {
  cart: getCart(),
};

export const cartSlice = createSlice({
  name: "cart",

  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Omit<Product, "qty">>) => {
      const product = action.payload;
      const existing = state.cart.find((item) => item.id === product.id);

      if (existing) {
        existing.qty += 1;
      } else {
        state.cart.push({ ...product, qty: 1 });
      }
      saveCart(state.cart)
    },

    increment: (state, action: PayloadAction<number>) => {
      const existing = state.cart.find((item) => item.id === action.payload);
      if (existing) {
        existing.qty += 1;
      }
      saveCart(state.cart)
    },

    decrement: (state, action: PayloadAction<number>) => {
      const existing = state.cart.find((item) => item.id === action.payload);
      if (existing && existing.qty > 1) {
        existing.qty -= 1;
      }
      saveCart(state.cart)
    },

    removeProduct: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
      saveCart(state.cart)
    },
  },
});

export const { addToCart, increment, decrement, removeProduct } =
  cartSlice.actions;

export const selectCart = (state: RootState) => state.cart.cart;

export default cartSlice.reducer;
