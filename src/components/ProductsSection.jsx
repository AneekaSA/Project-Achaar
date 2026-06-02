import ProductCard from "./ProductCard"

function ProductsSection() {

  const products = [
    {
      name: "Kondattam Chilli Achar",
      price: 320,
      image:
        "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=1200&auto=format&fit=crop",
    },

    {
      name: "Mango Achar",
      price: 300,
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1200&auto=format&fit=crop",
    },

    {
      name: "Lemon Achar",
      price: 290,
      image:
        "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?q=80&w=1200&auto=format&fit=crop",
    },

    {
      name: "Garlic Achar",
      price: 320,
      image:
        "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=1200&auto=format&fit=crop",
    },
  ]

  return (
    <section className="px-10 py-20 bg-[#FFFDF8]">

      <div className="flex justify-between items-center mb-10">

        <div>
          <p className="text-red-700 font-semibold uppercase tracking-wider">
            Our Bestsellers
          </p>

          <h2 className="text-5xl font-bold text-[#4B2E20] mt-2">
            Pickles You’ll Love
          </h2>
        </div>

        <button className="text-red-700 font-semibold">
          VIEW ALL PRODUCTS →
        </button>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {products.map((product, index) => (
          <ProductCard
            key={index}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}

      </div>

    </section>
  )
}

export default ProductsSection