

export type User = {
  id: string;
  name: string;
  email: string;
  role: TUser;
  image?: string;
};
export type TUser = "manager" | "user" | "admin";
export type Product = {
  _id?: string;
  productName: string;
  storeName: string;
  category: string;
  regularPrice: number;
  discountPercentage: number|"";
  discountedPrice: number |"";
  unit: string;
  stockQuantity: number;
  description: string;
  image: string;
  managerID: string;
  managerName: string;
  managerEmail: string;
  managerImage: string;
 createdAt: string; 
};