"use client"

import { store } from "@/redux/store";
import { ReactNode } from "react";
import { Provider } from "react-redux";

function ProviderStore({children}: {children: ReactNode}) {
  return (
    <Provider store={store}>
        {children}
    </Provider>
  )
}

export default ProviderStore