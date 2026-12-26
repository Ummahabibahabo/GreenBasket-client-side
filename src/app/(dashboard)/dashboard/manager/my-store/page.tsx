
import { ManagersOwnProduct } from "@/lib/action/manager";



const ManagerMyStorePage = async() => {
  const result = await ManagersOwnProduct();
  console.log("manager my store",result)
  return (
    <div>
      <h1>this is manager my store page</h1>
    </div>
  )
}

export default ManagerMyStorePage
