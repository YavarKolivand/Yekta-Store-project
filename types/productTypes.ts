interface ProductType {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  qty: number;
}

interface ProductsFetchParams {
  page: number;
  perPage: number;
  title?: string
}

interface ProductState {
  value: PaginationType | null;
  loading: boolean;
  error: string | null;
}

interface PaginationType {
  first: number | null;
  prev: number | null;
  next: number | null;
  last: number | null;
  pages: number;
  items: number;
  data: ProductType[]
}

type ParamsType = {
  params: Promise<{
    id: string;
  }>;
};

interface Discount {
  id: number;
  code: string;
  percentage: number;
}

interface DiscountState {
  percentage: number;
  discounts: Discount[];
  loading: boolean;
  error: string | null;
}

// header links value

export const navLinks = [
  {
    title: "خانه",
    href: "/",
  },
  {
    title: "فروشگاه",
    href: "/store",
  },
];


export type { ProductType, ParamsType, Discount, DiscountState, PaginationType, ProductsFetchParams, ProductState };
