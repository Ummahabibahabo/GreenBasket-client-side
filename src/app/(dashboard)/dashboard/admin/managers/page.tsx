
import { User } from "@/app/components/type";
import { getAllUsers } from "@/lib/action/user";
import ManagersClient from "./ManagersClient";


const ManagersPage = async () => {
  const result = await getAllUsers();

  const managers = (result || []).filter(
    (user: User) => user.role === "manager"
  );

  return <ManagersClient managers={managers} />;
};

export default ManagersPage;
