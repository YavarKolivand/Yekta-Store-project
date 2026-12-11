import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "@/redux/store";
import type { PaginationType, ProductsFetchParams, ProductState } from "@/types/productTypes";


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
  async ({ page, perPage, title }) => {
    const params = new URLSearchParams();

    params.set("_page", String(page));
    params.set("_per_page", String(perPage));

    if (title.trim()) {
      params.set("title:contains", title.trim());
    }

    const res = await fetch(
      `http://localhost:3001/products?${params.toString()}`,
      {
        cache: "no-store",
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