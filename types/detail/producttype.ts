
export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface RequestProductData {
    id: number
    name: string,
    price: number,
    category_id: number,
    stock: number,
    image: Text,
    category?: Category,
}
