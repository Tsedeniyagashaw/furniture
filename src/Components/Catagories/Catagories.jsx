import SectionTitle from "../SectionTitle/SectionTitle";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { ArrowRight } from "lucide-react";

const Categories = () => {
  const categories = [
    {
      title: "Library Stool",
      products: "568 products",
      image: "/public/images/Frame 48096216.png",
      gradient: "from-blue-500/50 to-purple-600/50",
    },
    {
      title: "Modern Chair",
      products: "421 products",
      image: "/public/images/Frame 48096217.png",
      gradient: "from-emerald-500/50 to-teal-600/50",
    },
    {
      title: "Office Table",
      products: "312 products",
      image: "/public/images/Frame 48096219.png",
      gradient: "from-orange-500/50 to-red-500/50",
    },
    {
      title: "Sofa & Couch",
      products: "276 products",
      image: "/public/images/Frame 48096219.png",
      gradient: "from-violet-500/50 to-indigo-600/50",
    },
    {
      title: "Dining Set",
      products: "189 products",
      image: "/public/images/Frame 48096216.png",
      gradient: "from-rose-500/50 to-pink-600/50",
    },
    {
      title: "Bookshelf",
      products: "234 products",
      image: "/public/images/Frame 48096217.png",
      gradient: "from-amber-500/50 to-yellow-600/50",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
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

  return (
    <div className="lg:container mx-auto py-16 px-4">
      <SectionTitle 
        title="Top Categories" 
        subtitle="Explore our curated collection of furniture categories"
        mb="mb-11" 
      />
      
      <div className="slider-container categories_slider w-full h-full">
        <Slider {...settings}>
          {categories.map((category, index) => (
            <div key={index} className="p-3">
              <div className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer">
               
                <div className="relative overflow-hidden">
                  <img
                    className="w-full h-[380px] object-cover transform group-hover:scale-110 transition-transform duration-700"
                    src={category.image}
                    alt={category.title}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-80 group-hover:opacity-90 transition-all duration-500`} />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_20%,_rgba(0,0,0,0.1)_100%)] opacity-60" />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                  <div className="transform group-hover:-translate-y-2 transition-transform duration-500">
                                  <h4 className="text-3xl font-bold text-white font-inter mb-3 capitalize drop-shadow-lg">
                      {category.title}
                    </h4>
                    <p className="text-lg text-gray-100 font-medium font-inter mb-6 drop-shadow-md">
                      {category.products}
                    </p>
                    <button className="bg-white/90 backdrop-blur-sm text-gray-900 px-6 py-3 rounded-full font-semibold flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-200 hover:bg-white hover:scale-105 shadow-lg">
                      Explore Now
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/30 rounded-3xl transition-all duration-500" />     
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Categories;