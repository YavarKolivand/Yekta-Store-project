import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "@/redux/store";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  qty: number
}

export interface ProductState {
  value: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  value: [],
  loading: false,
  error: null,
};

export const productsFetch = createAsyncThunk<Product[]>(
  "products/productsFetch",
  async () => {
    const res = await fetch("http://localhost:3001/products");

    if (!res.ok) {
      throw new Error("Failed to fetch products!");
    }

    return await res.json();
  }
);

export const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(productsFetch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(productsFetch.fulfilled, (state, action) => {
        state.loading = false;
        state.value = action.payload; 
      })
      .addCase(productsFetch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Something went wrong";
      });
  },
});

export const selectProducts = (state: RootState) => state.products.value;

export default productSlice.reducer;
