function Navbar() {
  return (
    <>

      {/* TOP BAR */}
      <div className="bg-red-800 text-white text-xs md:text-sm py-2 px-4 md:px-10 flex justify-between">
        <p>Traditional Taste</p>
        <p>Made in Kerala</p>
        <p>Free shipping ₹999+</p>
      </div>

      {/* NAVBAR */}
      <nav className="bg-[#F7F3E8] flex flex-col md:flex-row items-center justify-between px-5 md:px-10 py-5 gap-5">

        {/* LEFT */}
        <div className="flex gap-5 md:gap-8 font-medium text-[#4B2E20] text-sm md:text-base">
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        {/* LOGO */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-[#4B2E20]">
            Kondattam
          </h1>

          <p className="text-red-700 text-sm">
            Chilli Achar
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex gap-5 text-xl md:text-2xl text-[#4B2E20]">
          <span>🔍</span>
          <span>👤</span>
          <span>🛒</span>
        </div>

      </nav>

    </>
  )
}

export default Navbar