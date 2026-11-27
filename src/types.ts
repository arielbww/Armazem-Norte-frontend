export interface Client {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

export interface Favorite {
  id: number;
  client_id: number;
  product_id: number;
  created_at: string;
  product: Product | null;
  unavailable?: boolean;
}

export interface ClientInput {
  name: string;
  email: string;
  password?: string;
}

export interface Credentials {
  email: string;
  password: string;
}

export interface FieldIssue {
  field: string;
  message: string;
}
