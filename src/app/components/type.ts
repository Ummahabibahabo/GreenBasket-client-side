

export type User = {
  id: string;
  name: string;
  email: string;
  role: TUser;
  image?: string;
};
export type ProfileUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  image?: string | null;
};
export type TUser = "manager" | "customer" | "admin";
export type Product = {
  _id?: string;
  productName: string;
  storeName: string;
  category: string;
  regularPrice: number;
  discountPercentage: number | "";
  discountedPrice: number | "";
  unit: string;
  stockQuantity: number;
  soldQuantity: number;
  stockStatus?: "Low Stock" | "Out of Stock" | "Available Stock" | null;
  description: string;
  image: string;
  managerID: string;
  managerName: string;
  managerEmail: string;
  managerImage: string;
  createdAt: string;
};
export type Cart = {
  _id: string;
  userEmail: string;
  productId: string;
  productName: string;
  image: string;
  category: string;
  storeName: string;
  price: number;
  quantity: number;
  totalPrice: number;
  createdAt?: Date;
};
export type AddCartData = {
  productId: string;
  quantity: number;
  userEmail: string;
};
export type CheckoutData = {
  customerName: string;
  contactNumber: string;
  deliveryAddress: string;
  paymentMethod: string;
  orderDate: string;
};

export interface OrderItem {
  productId: string;
  productName: string;
  image: string;
  price: number;
  quantity: number;
  totalPrice: number;
}

export interface Order {
  _id: string;
  orderNumber: string;
  paymentGroupId: string;
  customerEmail: string;
  customerName: string;
  contactNumber: string;
  deliveryAddress: string;
  storeName: string;
  orderDate: string;
  deliveryDate?: string;
  items: OrderItem[];
  totalAmount: number;
  transactionId: string;
  paymentStatus: "Paid" | "Pending" | "Failed";
  paymentTime: string;
  orderStatus: OrderStatus;
  createdAt: string;
  paymentResult: "Success" | "Failed" | "Cancelled";
}

export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

  export type Manager = {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: string;
  isActive?: boolean;
};