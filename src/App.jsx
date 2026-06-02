import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import ProductsSection from "./components/ProductsSection"

function App() {
  return (
    <div className="bg-[#F7F3E8] min-h-screen">
      <Navbar />
      <HeroSection />
      <ProductsSection />
    </div>
  )
}

export default App