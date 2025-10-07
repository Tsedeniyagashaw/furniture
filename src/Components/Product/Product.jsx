import { useState } from "react";
import SectionTitle from "../SectionTitle/SectionTitle";
import { ShoppingCart, Heart, Eye, Star } from "lucide-react";

const Product = () => {
  const [active, setActive] = useState({
    id: 0,
    title: "all",
    product: "all",
  });

  const [wishlist, setWishlist] = useState([]);

  const productTitle = [
    { id: 0, title: "All Products", product: "all" },
    { id: 1, title: "New Arrivals", product: "newest" },
    { id: 2, title: "Trending Now", product: "trending" },
    { id: 3, title: "Best Sellers", product: "best_seller" },
  ];

  const products = [
    {
      title: "Modern Library Stool",
      status: "new",
      price: "$42.00",
      image: "/public/images/Image Product.png",
      originalPrice: "$200",
      product: "newest",
      rating: 4.5,
      reviews: 128,
      colors: ["#3B82F6", "#10B981", "#F59E0B"],
    },
    {
      title: "Ergonomic Stool Chair",
      status: "new",
      price: "$32.00",
      image: "/public/images/image-from-rawpixel-id-2384735-original 1 (1).png",
      product: "newest",
      rating: 4.2,
      reviews: 89,
      colors: ["#EF4444", "#8B5CF6", "#06B6D4"],
    },
    {
      title: "Premium Library Stool",
      status: "best_seller",
      price: "$42.00",
      image: "/public/images/image-from-rawpixel-id-2384735-original 1 (2).png",
      originalPrice: "$200",
      product: "best_seller",
      rating: 4.8,
      reviews: 256,
      colors: ["#6366F1", "#000000", "#DC2626"],
    },
    {
      title: "Contemporary Stool Chair",
      status: "trending",
      price: "$32.00",
      image: "/public/images/image-from-rawpixel-id-2384735-original 1 (3).png",
      product: "trending",
      rating: 4.3,
      reviews: 167,
      colors: ["#059669", "#7C3AED", "#EA580C"],
    },
    {
      title: "Classic Wooden Stool",
      status: "new",
      price: "$38.00",
      image: "/public/images/Image Product.png",
      originalPrice: "$180",
      product: "newest",
      rating: 4.6,
      reviews: 94,
      colors: ["#92400E", "#1E40AF", "#0F766E"],
    },
    {
      title: "Minimalist Office Stool",
      status: "trending",
      price: "$45.00",
      image: "/public/images/image-from-rawpixel-id-2384735-original 1 (1).png",
      product: "trending",
      rating: 4.4,
      reviews: 203,
      colors: ["#6B7280", "#1F2937", "#BE185D"],
    },
    {
      title: "Executive Library Chair",
      status: "best_seller",
      price: "$52.00",
      image: "/public/images/image-from-rawpixel-id-2384735-original 1 (2).png",
      originalPrice: "$220",
      product: "best_seller",
      rating: 4.9,
      reviews: 312,
      colors: ["#1E40AF", "#B45309", "#047857"],
    },
    {
      title: "Modern Bar Stool",
      status: "new",
      price: "$35.00",
      image: "/public/images/image-from-rawpixel-id-2384735-original 1 (3).png",
      product: "newest",
      rating: 4.1,
      reviews: 76,
      colors: ["#DC2626", "#7DD3FC", "#FBBF24"],
    },
  ];

  const toggleWishlist = (index) => {
    setWishlist(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const productsFilter =
    active.product === "all"
      ? products
      : products.filter((product) => product.product === active.product);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={`${
          i < Math.floor(rating)
            ? "text-yellow-400 fill-yellow-400"
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="lg:container mx-auto py-16 px-4">

      <div className="flex flex-col items-center justify-center mb-12">
        <SectionTitle 
          title="Our Products" 
          subtitle="Discover our carefully curated collection of premium furniture"
          textAlign={"center"} 
          mb={"mb-8"} 
        />
        <div className="flex items-center justify-center gap-2 flex-wrap bg-gray-100/20 backdrop-blur-sm rounded-2xl p-2">
          {productTitle.map((title) => (
            <button
              key={title.id}
              onClick={() =>
                setActive({ id: title.id, product: title.product })
              }
              className={`text-sm px-6 py-3 rounded-xl transition-all duration-300 whitespace-nowrap ${
                active.id === title.id
                  ? "text-yellow-700 font-bold   uppercase"
                  : "text-gray-600 font-semibold  hover:text-yellow-700 hover:bg-white/80"
              }`}
            >
              {title.title}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {productsFilter.map((product, index) => (
          <div
            key={index}
            className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 p-5 border border-gray-100 hover:border-yellow-100 flex flex-col relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50/50 to-yellow-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative mb-4 overflow-hidden rounded-2xl">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-[240px] object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
              />
              {product.status && (
                <span className={`absolute top-3 left-3 text-yellow-900 text-xs px-3 py-1.5 rounded-sm uppercase font-semibold shadow-lg  backdrop-blur-sm   bg-white/10
                }`}>
                  {product.status.replace('_', ' ')}
                </span>
              )}
              {product.originalPrice && (
                <span className="absolute top-3 right-3 bg-yellow-800 text-white text-xs px-2 py-1 rounded-lg font-semibold">
                  {Math.round((1 - parseFloat(product.price.replace('$', '')) / parseFloat(product.originalPrice.replace('$', ''))) * 100)}% OFF
                </span>
              )}

              <div className="absolute top-1/2 right-3 transform -translate-y-1/2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                <button 
                  onClick={() => toggleWishlist(index)}
                  className={`p-2 rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 ${
                    wishlist.includes(index)
                      ? "bg-yellow-500 text-white"
                      : "bg-white/90 text-gray-700 hover:bg-yellow-500 hover:text-white"
                  }`}
                >
                  <Heart size={16} fill={wishlist.includes(index) ? "currentColor" : "none"} />
                </button>
                <button className="p-2 rounded-full bg-white/90 text-gray-700 shadow-lg backdrop-blur-sm hover:bg-yellow-500 hover:text-white transition-all duration-300">
                  <Eye size={16} />
                </button>
              </div>
            </div>
            <div className="relative flex-1 flex flex-col">
              <h4 className="text-lg font-semibold text-gray-900 font-inter mb-2 line-clamp-2 leading-tight">
                {product.title}
              </h4>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-sm text-gray-500">({product.reviews})</span>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs text-gray-500">Colors:</span>
                <div className="flex gap-1">
                  {product.colors.map((color, colorIndex) => (
                    <div
                      key={colorIndex}
                      className="w-4 h-4 rounded-full border border-gray-200 shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <p className="text-xl font-bold text-yellow-700">
                    {product.price}
                  </p>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      {product.originalPrice}
                    </span>
                  )}
                </div>
                
                <button className="bg-yellow-600/20 text-yellow-900 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105 shadow-md">
                  <ShoppingCart size={18} />
                  <span className="text-sm">Add</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {productsFilter.length > 0 && (
        <div className="text-center mt-12">
          <button className="bg-yellow-600   text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105 shadow-lg">
            Load More Products
          </button>
        </div>
      )}
    </div>
  );
};

export default Product;