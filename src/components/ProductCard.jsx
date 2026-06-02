function ProductCard({ name, price, image }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 transition duration-300">

      <img
        src={image}
        alt={name}
        className="w-full h-72 object-cover"
      />

      <div className="p-5">

        <h3 className="text-2xl font-semibold text-[#4B2E20]">
          {name}
        </h3>

        <p className="text-red-700 text-xl mt-2 font-bold">
          ₹{price}
        </p>

        <button className="mt-5 w-full bg-red-700 hover:bg-red-800 text-white py-3 rounded-xl font-semibold">
          ADD TO CART
        </button>

      </div>

    </div>
  )
}

export default ProductCard