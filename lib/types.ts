export type Line = {
  id: string;
  title: string;
  label: string;
  price: number;
  qty: number;
  image?: string;
  stock: string;
  inventory: number | null;
};
