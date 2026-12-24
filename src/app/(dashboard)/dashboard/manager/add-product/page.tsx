
import {
  MdOutlineAddPhotoAlternate,
  MdOutlineInventory2,
  MdOutlineStore,
  MdOutlineCategory,
  MdOutlineScale,
  MdOutlinePayments,
  MdOutlineDiscount,
  MdOutlineDescription,
} from "react-icons/md";

const AddProductPage = () => {
  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Add New Product
        </h1>
        <p className="text-gray-500 mt-2">
          Add a new grocery product to your store inventory.
        </p>
      </div>

      <form className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-8 space-y-6">

        {/* Product Image */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Product Image
          </label>

          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center">
            <MdOutlineAddPhotoAlternate className="text-5xl text-green-700 mb-3" />
            <p className="font-semibold text-gray-700">
              Upload Product Image
            </p>
            <p className="text-sm text-gray-400 mt-1">
              PNG, JPG or WEBP (Max 5MB)
            </p>
            <input
              type="file"
              accept="image/*"
              className="mt-4 text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-green-100 file:text-green-700 file:font-semibold"
            />
          </div>
        </div>

        {/* Product Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Product Name
          </label>
          <input
            type="text"
            placeholder="Enter product name"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
          />
        </div>

        {/* Store & Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlineStore className="text-lg text-green-700" />
              Store Name
            </label>
            <input
              type="text"
              placeholder="Enter store name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlineCategory className="text-lg text-green-700" />
              Category
            </label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600">
              <option value="">Select category</option>
              <option>Fruits</option>
              <option>Vegetables</option>
              <option>Dairy</option>
              <option>Meat & Fish</option>
              <option>Beverages</option>
              <option>Snacks</option>
              <option>Others</option>
            </select>
          </div>
        </div>

        {/* Price & Unit */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlinePayments className="text-lg text-green-700" />
              Regular Price (৳)
            </label>
            <input
              type="number"
              placeholder="Enter regular price"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlineDiscount className="text-lg text-green-700" />
              Discounted Price (৳)
            </label>
            <input
              type="number"
              placeholder="Optional"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlineScale className="text-lg text-green-700" />
              Product Unit
            </label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600">
              <option value="">Select unit</option>
              <option>Kg</option>
              <option>Gram</option>
              <option>Liter</option>
              <option>Piece</option>
              <option>Packet</option>
              <option>Dozen</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MdOutlineInventory2 className="text-lg text-green-700" />
              Stock Quantity
            </label>
            <input
              type="number"
              placeholder="Enter stock quantity"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <MdOutlineDescription className="text-lg text-green-700" />
            Product Description
          </label>
          <textarea
            rows={5}
            placeholder="Write a description about your product..."
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-600 resize-none"
          />
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-3">
          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-lg transition-colors"
          >
            <span className="flex items-center justify-center gap-2">
              <MdOutlineAddPhotoAlternate className="text-xl" />
              Add Product
            </span>
          </button>
        </div>

      </form>
    </div>
  );
};

export default AddProductPage;
