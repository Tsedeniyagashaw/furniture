import SectionTitle from "../SectionTitle/SectionTitle";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { ShoppingCart, Heart, Eye } from "lucide-react";
import { useState } from "react";

const Features = () => {
  const [wishlist, setWishlist] = useState([]);

  const features = [
    {
      title: "Library Stool",
      status: "new",
      price: "$42.00",
      image: "/public/images/Frame 48096220.png",
      originalPrice: "$200",
      rating: 4.5,
    },
    {
      title: "Library Stool Chair",
      status: "sales",
      price: "$32.00",
      image: "/public/images/Frame 48096221.png",
      originalPrice: "$280",
      rating: 4.2,
    },
    {
      title: "Modern Library Stool",
      status: "new",
      price: "$42.00",
      image: "/public/images/Frame 48096244 (1).png",
      originalPrice: "$200",
      rating: 4.8,
    },
    {
      title: "Premium Stool Chair",
      status: "sales",
      price: "$32.00",
      image: "/public/images/Frame 48096244.png",
      originalPrice: "$280",
      rating: 4.3,
    },
  ];

  const toggleWishlist = (index) => {
    setWishlist(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    cssEase: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
    responsive: [
      { 
        breakpoint: 1024, 
        settings: { 
          slidesToShow: 2,
          dots: true
        } 
      },
      { 
        breakpoint: 768, 
        settings: { 
          slidesToShow: 1,
          dots: true
        } 
      },
    ],
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-sm ${
          i < Math.floor(rating)
            ? "text-yellow-400"
            : i < rating
            ? "text-yellow-300"
            : "text-gray-300"
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="lg:container mx-auto py-16 px-4">
      <SectionTitle 
        title="Featured Products" 
        subtitle="Discover our handpicked collection of premium items"
        mb="mb-11" 
      />
      
      <div className="slider-container features_slider w-full h-full">
        <Slider {...settings}>
          {features.map((feature, index) => (
            <div key={index} className="p-3">
              <div className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 p-6 border border-gray-100 hover:border-yellow-100 relative overflow-hidden">
                
                <div className="absolute inset-0 bg-indigo-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <img
                    className="w-full h-[280px] object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                    src={feature.image}
                    alt={feature.title}
                  />
                <div
  className={`absolute top-4 left-4 text-white text-xs uppercase px-3 py-2 rounded-md font-semibold shadow-sm backdrop-blur-sm   bg-white/10
  }`}
>
  {feature.status}
</div>

                  {feature.originalPrice && (
                    <div className="absolute top-4 right-4 bg-yellow-700 text-white text-xs px-2 py-1 rounded-sm font-semibold">
                      {Math.round((1 - parseFloat(feature.price.replace('$', '')) / parseFloat(feature.originalPrice.replace('$', ''))) * 100)}% OFF
                    </div>
                  )}
                  <div className="absolute top-1/2 right-4 transform -translate-y-1/2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                    <button 
                      onClick={() => toggleWishlist(index)}
                      className={`p-2 rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 ${
                        wishlist.includes(index)
                          ? "bg-yellow-500 text-white"
                          : "bg-white/90 text-gray-700 hover:bg-gray-500 hover:text-white"
                      }`}
                    >
                      <Heart size={18} fill={wishlist.includes(index) ? "currentColor" : "none"} />
                    </button>
                    <button className="p-2 rounded-full bg-white/90 text-gray-700 shadow-lg backdrop-blur-sm hover:bg-yellow-500 hover:text-white transition-all duration-300">
                      <Eye size={18} />
                    </button>
                  </div>
                </div>
                <div className="relative">
                  <div className="flex items-center gap-1 mb-3">
                    {renderStars(feature.rating)}
                    <span className="text-sm text-gray-500 ml-1">({feature.rating})</span>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xl text-gray-900 capitalize font-bold font-inter line-clamp-1">
                      {feature.title}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <p className="text-2xl text-gray-700 font-bold font-inter">
                        {feature.price}
                      </p>
                      {feature.originalPrice && (
                        <span className="text-lg text-gray-400 font-normal line-through">
                          {feature.originalPrice}
                        </span>
                      )}
                    </div>
                    
                    <button className=" bg-yellow-600/20 h-12 w-12 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl group/cart">
                      <ShoppingCart size="1.3rem" color="brown" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Features;