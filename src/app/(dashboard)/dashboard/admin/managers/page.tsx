import { getAllUsers } from "@/lib/action/user";
import ManagersClient from "./ManagersClient";

const ManagersPage = async () => {
  const managers = await getAllUsers();

  return <ManagersClient managers={managers} />;
};

export default ManagersPage;