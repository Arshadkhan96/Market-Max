import React, { useEffect, useState } from 'react';
import mensCollectionImage from "../../assets/mens-collection.webp";
import womensCollectionImage from "../../assets/womens-collection.webp";
import { Link, useLocation } from 'react-router-dom';

const GenderCollectionSection = () => {
  const location = useLocation();
  const [activeGender, setActiveGender] = useState('');

  // Update active gender based on URL
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const gender = searchParams.get('gender');
    if (gender) {
      // Normalize to lowercase for UI state
      setActiveGender(gender.toLowerCase());
    } else {
      setActiveGender('');
    }
  }, [location.search]);
  return (
    <section className='py-16 px-4 lg:px-0'>
      <div className="container mx-auto flex flex-col md:flex-row gap-8">
        
        {/* Women's Collection */}
        <div className='relative flex-1'>
          <img 
            src={womensCollectionImage} 
            alt="Women's Collection" 
            className='w-full h-[700px] object-cover' 
          />
          <div className='absolute bottom-8 left-8 bg-white bg-opacity-90 p-4 rounded-md shadow'>
            <h2 className='text-2xl font-bold text-gray-900 mb-3'> 
              Women's Collection
            </h2>

            {/* <Link 
              to="/collections/all?gender=women" 
              className={`text-gray-900 underline hover:text-black ${
                activeGender === 'women' ? 'font-bold text-blue-600' : ''
              }`}
              state={{ fromGenderCollection: true }}
              onClick={() => setActiveGender('women')}
            >
              Shop Now
            </Link> */}

                      <Link
            to="/collections/all?gender=women"
            state={{ fromGenderCollection: true }}
            onClick={() => setActiveGender('women')}
            className={`group relative inline-flex items-center gap-2 overflow-hidden rounded bg-neutral-900 px-[18px] py-[11px] text-sm font-medium text-white transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3b14] ${
              activeGender === 'women' ? 'ring-2 ring-[#ff3b14] ring-offset-2' : ''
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
        </div>

        {/* Men's Collection */}
        <div className='relative flex-1'>
          <img 
            src={mensCollectionImage} 
            alt="Men's Collection" 
            className='w-full h-[700px] object-cover' 
          />
          <div className='absolute bottom-8 left-8 bg-white bg-opacity-90 p-4 rounded-md shadow'>
            <h2 className='text-2xl font-bold text-gray-900 mb-3'> 
              Men's Collection
            </h2>


            {/* <Link 
              to="/collections/all?gender=men" 
              className={`text-gray-900 underline hover:text-black ${
                activeGender === 'men' ? 'font-bold text-blue-600' : ''
              }`}
              state={{ fromGenderCollection: true }}
              onClick={() => setActiveGender('men')}
            >
              Shop Now
            </Link> */}

               <Link
              to="/collections/all?gender=men"
              state={{ fromGenderCollection: true }}
              onClick={() => setActiveGender('men')}
              className={`group relative inline-flex items-center gap-2 overflow-hidden rounded bg-neutral-900 px-[18px] py-[11px] text-sm font-medium text-white transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3b14] ${
                activeGender === 'men' ? 'ring-2 ring-[#ff3b14] ring-offset-2' : ''
              }`}
            >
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
        </div>

      </div>
    </section>
  );
};

export default GenderCollectionSection;