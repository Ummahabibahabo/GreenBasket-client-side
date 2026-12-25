import { getProducts } from "@/lib/action/products";
import { Product } from "../components/type";
import ShopSearchPage from "./shopSearch";


const ProductPage = async() => {
    const result: Product[] = await getProducts()
    
  return (
    <div>
          <ShopSearchPage result={ result}></ShopSearchPage>
    </div>
  )
}

export default ProductPage
