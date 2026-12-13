import { Link } from "react-router-dom"
import ShopButton from "../Layout/ShopButton"
import heroImg from "../../assets/rabbit-hero.webp"
const Hero = () => {
  return (
    <section className=" relative">
        <img src={heroImg} alt="Rabbit"
         className="w-full h-[400px] md:h-[600px] lg:h-[750px] object-cover" />

        <div className="absolute inset-0 bg-black bg-opacity-5 flex items-center justify-center">
            <div className="text-center text-white p-6">
            <h1 className="text-4xl md:text-9xl font-bold tracking-tight uppercase mb-4 drop-shadow-lg">
                Vacation <br/> Ready
            </h1>
            <p className="text-sm md:text-lg mb-6 drop-shadow-md">
                Explore our vacation-ready outfits with fast worldwide Shipping! (test).
            </p>

            {/* <Link to="#" className="bg-white text-gray-950 px-6 py-2 rounded-sm text-lg">
            Shop Now
            </Link> */}
            
            <div className="text-center">
                <ShopButton to='/collections/all'>Shop Now</ShopButton>
            </div>


            </div>
        </div>
    </section>
  )
}
  
export default Hero




