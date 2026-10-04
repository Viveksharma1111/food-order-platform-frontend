export type Role = "ADMIN" | "OPERATOR" | "CUSTOMER";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FoodSummary {
  id: string;
  name: string;
  description: string;
  category: string;
  /** Decimal money is returned by the API as an exact two-decimal string. */
  price: string;
}

export interface Food extends FoodSummary {
  availability: boolean;
  archived: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CustomerFood = FoodSummary;

export type OrderStatus = "PLACED" | "PREPARING" | "COMPLETED" | "CANCELLED";

export interface OrderItem {
  foodId: string;
  foodName: string;
  unitPrice: string;
  quantity: number;
  lineTotal: string;
}

export interface Order {
  id: string;
  reference: string;
  status: OrderStatus;
  notes: string | null;
  total: string;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface StaffOrder extends Order {
  customer: Pick<User, "id" | "name" | "email" | "role" | "active">;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginData {
  token: string;
  tokenType: "Bearer";
  expiresIn: string;
  user: User;
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiErrorBody {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiErrorBody;

export interface ApiErrorPayload {
  code?: string;
  message?: string;
}
