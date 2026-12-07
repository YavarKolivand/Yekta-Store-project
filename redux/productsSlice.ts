import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "@/redux/store";
import type { PaginationType } from "@/types/productTypes";

interface ProductsFetchParams {
  page: number;
  perPage: number;
}

export interface ProductState {
  value: PaginationType | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  value: null,
  loading: false,
  error: null,
};

export const productsFetch = createAsyncThunk<
  PaginationType,
  ProductsFetchParams
>(
  "products/productsFetch",
  async ({ page, perPage }) => {
    const res = await fetch(
      `http://localhost:3001/products?_page=${page}&_per_page=${perPage}`,{
        cache:"no-store"
      }
    );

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
        state.error =
          action.error.message ?? "خطا در دریافت اطلاعات محصولات!!";
      });
  },
});

export const selectProducts = (state: RootState) =>
  state.products.value;

export default productSlice.reducer;