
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
    is_popular?: boolean,
    is_rating?: number,
    category?: {
      id: number,
      name: string,
      description: string,
      created_at: string,
    },
    code: string,
    size: string[],
    description: string,
    product_image?: {
      id: number,
      product_id: number,
      sub_image: string[],
    },
  
}

export interface ImageFile {
  file: File;
  preview?: string;
}

export interface RequestProductImage {
  id: number;
  product_id: number;
  sub_image: ImageFile[];
}
