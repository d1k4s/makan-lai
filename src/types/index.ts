export interface Variant {
  weight: string;
  price: number;
}

export interface Menu {
  id: string;
  name: string;
  description: string;
  variants: Variant[];
  stockLeft: number;
  imageUrl: string;
}