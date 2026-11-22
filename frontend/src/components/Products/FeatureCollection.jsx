import { Link } from 'react-router-dom'
import featured from "../../assets/featured.webp"
const FeatureCollection = () => {
  return (
    <div className='py-16 px-4 lg:px-0'>
      <div className='container  mx-auto flex flex-col-reverse lg:flex-row items-center bg-green-50 rounded-3xl '>
        {/* Left Content */}
        <div className="lg:w-1/2 p-8 text-center lg:text-left">
          <h2 className=" text-lg font-semibold text-gray-700 mb-2">
            Comfort And Style
          </h2>

          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Apparel made for your everyday life
          </h2>
          <p className='text-lg text-gray-600 mb-6'>
            Discover high-quality, comfortable clothing that effortlessly blends fashion and function. Design to make you look and feel great every day.
          </p>

          {/* <Link to='/collections/all' className='bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800'>
                Shop Now
                </Link>
                 */}
          <Link
            to="/collections/all"
            className={`group relative inline-flex items-center gap-2 overflow-hidden rounded bg-neutral-900 px-[18px] py-[11px] text-sm font-medium text-white transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3b14]'ring-2 ring-[#ff3b14] ring-offset-2' : ''
              }`}
          >
            {/* red fill that rises on hover */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-0 w-full bg-[#ff3b14] transition-all duration-300 group-hover:h-full"
            />
            <span className="relative z-10">Shop Now</span>
            <svg
              className="relative z-10 transition-transform duration-300 group-hover:-translate-y-[3px] group-hover:translate-x-[3px]"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>


        </div>

        {/* // Right Content */}

        <div className="lg:w-1/2">
          <img src={featured} alt="featured collection"
            className='w-full h-full object-cover lg:rounded-tr-3xl lg:rounded-br-3xl'
          />
        </div>
      </div>


    </div>
  )
}

export default FeatureCollection
