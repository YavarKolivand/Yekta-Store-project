import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '@/redux/cartSlice'
import productsReducer from '@/redux/productsSlice'
import discountReducer from '@/redux/discountSlice'

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    discounts: discountReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store