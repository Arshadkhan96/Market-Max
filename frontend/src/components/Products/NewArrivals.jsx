import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import axios from 'axios'
import { formatPrice } from '../../utils/formatPrice'

const fallbackProductImage =
  'https://via.placeholder.com/800x1000?text=No+Image+Available'

const getProductImageUrl = (product) => {
  const firstImage = Array.isArray(product?.images) ? product.images[0] : null

  if (!firstImage) return fallbackProductImage
  if (typeof firstImage === 'string') return firstImage
  return firstImage.url || fallbackProductImage
}

const getProductImageAlt = (product) => {
  const firstImage = Array.isArray(product?.images) ? product.images[0] : null
  return firstImage?.altText || product?.name || 'Product image'
}

const NewArrivals = () => {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // 👇 drag-to-scroll states
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

const [newArrivals,setNewArrivals] = useState([])



useEffect(() => {
  const fetchNewArrivals = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`,
        {
          headers: {
            'Cache-Control': 'no-cache',
            Pragma: 'no-cache',
            Expires: '0',
          },
        }
      );

      // Only set if data exists
      if (response.data && response.data.length > 0) {
        setNewArrivals(response.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  fetchNewArrivals();
}, []);



  // ✅ Drag Events
  const handleMouseDown = (e) => {
    setIsDragging(true)
    setStartX(e.pageX - scrollRef.current.offsetLeft)
    setScrollLeft(scrollRef.current.scrollLeft)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - scrollRef.current.offsetLeft
    const walk = (x - startX) * 1 // scroll-fastness multiplier
    scrollRef.current.scrollLeft = scrollLeft - walk
  }

  const handleMouseUpOrLeave = () => {
    setIsDragging(false)
  }

  // ✅ Button Scroll
  const scroll = (direction) => {
    const container = scrollRef.current
    if (!container) return
    const scrollAmount = container.clientWidth
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  // ✅ Update button state
  const updateScrollButtons = () => {
    const container = scrollRef.current
    if (!container) return
    const scrollLeft = container.scrollLeft
    const maxScrollLeft = container.scrollWidth - container.clientWidth
    setCanScrollLeft(scrollLeft > 0)
    setCanScrollRight(scrollLeft < maxScrollLeft)
  }

  useEffect(() => {
    const container = scrollRef.current
    if (container) {
      container.addEventListener('scroll', updateScrollButtons)
      updateScrollButtons()
    }
    return () => {
      if (container) {
        container.removeEventListener('scroll', updateScrollButtons)
      }
    }
  }, [newArrivals])

  return (
    <section>
      <div className="container mx-auto text-center mb-10 relative">
        <h2 className="text-3xl font-bold mb-4">Explore New Arrivals</h2>
        <p className="text-lg text-gray-600 mb-8">
          Discover the latest styles straight off the runway, freshly added to keep your wardrobe on the cutting edge of fashion.
        </p>

        {/* Scroll Buttons */}
        <div className="absolute right-0 bottom-[-30px] space-x-2 flex pr-4">
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className={`p-2 rounded border bg-white text-black ${!canScrollLeft ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <FiChevronLeft className="text-2xl" />
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className={`p-2 rounded border bg-white text-black ${!canScrollRight ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <FiChevronRight className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Scrollable Product Slider */}
      <div
        ref={scrollRef}
        className="container mx-auto overflow-x-auto overflow-y-hidden flex space-x-6 scroll-smooth px-4 cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
      >
        {newArrivals.map((product) => (
          <div
            key={product._id || product.name}
            className="min-w-[100%] sm:min-w-[50%] lg:min-w-[30%] bg-white rounded-lg overflow-hidden transform transition-transform hover:scale-105 duration-300 shadow-md"
          >
            <Link to={`/product/${product._id}`} className="block">
              <div className="bg-neutral-100">
                <img
                  src={getProductImageUrl(product)}
                  alt={getProductImageAlt(product)}
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>
              <div className="p-4">
                <h4 className="text-sm font-medium text-gray-900 truncate">{product.name}</h4>
                <p className="text-sm text-gray-600 mt-1">{formatPrice(product.price)}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default NewArrivals