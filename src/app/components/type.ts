

export type User = {
  id: string;
  name: string;
  email: string;
  role: TUser;
  image?: string;
};
export type TUser = "manager" | "user" | "admin";