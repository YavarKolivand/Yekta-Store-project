import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";
import type { RootState } from "@/redux/store";
import { Discount, DiscountState } from "@/types/productTypes";


const initialState: DiscountState = {
  percentage: 0,
  discounts: [],
  loading: false,
  error: null,
};

export const discountsFetch = createAsyncThunk<Discount[]>(
  "discount/discountsFetch",
  async () => {
    const res = await fetch("http://localhost:3001/discounts");
    if (!res.ok) {
      throw new Error("Failed to fetch products!");
    }

    return await res.json();
  },
);

export const discountSlice = createSlice({
  name: "discount",

  initialState,
  reducers: {
    addPercentage: (state, action)=>{
      state.percentage = action.payload;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(discountsFetch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(discountsFetch.fulfilled, (state, action) => {
        state.discounts = action.payload;
        state.loading = false;
      })
      .addCase(discountsFetch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "خطا در دریافت کد های تخفیف!!";
      });
  },
});

export const { addPercentage } = discountSlice.actions;

export const selectCart = (state: RootState) => state.discounts.discounts;

export default discountSlice.reducer;
