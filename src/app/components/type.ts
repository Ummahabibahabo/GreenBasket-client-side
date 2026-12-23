export interface User  {
    name: string;
    email: string;
    password: string;
    role: " user"|"manager";
    image:string
}