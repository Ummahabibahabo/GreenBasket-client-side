import { getDetailsProduct } from "@/lib/action/products";
import { getSession } from "better-auth/api";
import DetailsProductPage from "./DetailsProductPage";


const DetailsPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const detailsData = await getDetailsProduct(id);
   
  return (
    <div>
          <DetailsProductPage detailsData={ detailsData}></DetailsProductPage>
    </div>
  )
}

export default DetailsPage
