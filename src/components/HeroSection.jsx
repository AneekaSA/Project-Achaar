function HeroSection() {
  return (
    <section className="bg-[#F7F3E8] px-5 md:px-10 py-12 md:py-16">

      <div className="grid md:grid-cols-2 items-center gap-10">

        {/* LEFT */}
        <div>

          <p className="text-red-700 font-semibold mb-4 tracking-wide text-sm md:text-base">
            HOMEMADE KERALA PICKLES
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#4B2E20]">
            Homemade Kerala Pickles
            <span className="block text-red-700">
              Made with Love
            </span>
          </h1>

          <p className="mt-6 text-gray-700 text-base md:text-lg max-w-lg leading-7 md:leading-8">
            Authentic recipes, handpicked ingredients and sun-dried to perfection.
            A taste that stays with you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">

            <button className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-lg font-semibold transition">
              SHOP NOW
            </button>

            <button className="border-2 border-red-700 text-red-700 px-6 py-3 rounded-lg font-semibold hover:bg-red-700 hover:text-white transition">
              WHATSAPP US
            </button>

          </div>

        </div>

        {/* RIGHT */}
        <div className="flex justify-center">

          <img
            src="https://images.unsplash.com/photo-1604908554027-1b1c1d4b7c54?q=80&w=1200&auto=format&fit=crop"
            alt="Kerala Pickle"
            className="rounded-[30px] shadow-2xl w-full max-w-[550px] h-auto object-cover"
          />

        </div>

      </div>

    </section>
  )
}

export default HeroSection