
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
    category?: {
      id: number,
      name: string,
      description: string,
      created_at: string,
    },
    code: string,
    description: string,
}
