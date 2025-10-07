import { MoveRight } from "lucide-react";

const Banner = () => {
  return (
    <div className="w-full bg-gradient-to-r from-gray-50 to-yellow-50">
      <div className="container mx-auto px-30 ">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 py-6">
          <div className="flex-1 flex flex-col items-start justify-center space-y-6 max-w-2xl">
            <p className="text-sm font-inter text-yellow-600 uppercase font-semibold tracking-wider">
              Premium Home Collection
            </p>
                     <h1 className="text-4xl lg:text-6xl text-gray-900 font-inter font-bold leading-tight">
              Elevate Your <span className="text-yellow-700">Home Style</span> With Modern Furniture
            </h1>
                        <p className="text-lg text-gray-600 font-inter leading-relaxed">
              Discover our curated collection of premium furniture that combines comfort, 
              style, and functionality to transform your living space.
            </p>
                        <button className="group flex items-center justify-center gap-3 px-8 py-4 bg-yellow-700 text-white rounded-lg cursor-pointer hover:bg-yellow-800 transition-all duration-300 shadow-lg hover:shadow-xl">
              <span className="font-semibold">Shop Collection</span>
              <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center lg:justify-end">
            <div className="relative max-w-lg w-full">
              <img 
                src="/public/images/ornament.png" 
                alt="Modern Chair Design"  
                className="w-full h-auto object-contain transform hover:scale-105 transition-transform duration-500"
              />
            
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-yellow-400 rounded-full mix-blend-multiply opacity-20 animate-pulse"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-yellow-400 rounded-full mix-blend-multiply opacity-20 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Banner