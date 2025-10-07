import Banner from "../../Components/Banner/Banner";
import Brand from "../../Components/Brand/Brand";
import Catagories from "../../Components/Catagories/Catagories";
import Clients from "../../Components/Clients/Clients";
import Delivery from "../../Components/Delivery/Delivery";
import Features from "../../Components/Features/Features";
import Footer from "../../Components/Footer/Footer";
import Product from "../../Components/Product/Product";

const Home = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Banner Section */}
      <div className="w-full min-h-[850px] flex items-center justify-center bg-gray-100 rounded-b-3xl overflow-hidden">
        <Banner />
      </div>

      {/* Delivery Info */}
      <div className="w-full py-5">
        <Delivery />
      </div>

      {/* Brands */}
      {/* <div className="w-full h-[171px] mt-10">
        <Brand />
      </div> */}

      {/* Featured Products */}
      <div className="w-full py-6">
        <Features />
      </div>

      {/* Categories */}
      <div className="w-full py-6">
        <Catagories />
      </div>

      {/* Product Section */}
      <div className="w-full py-6">
        <Product />
      </div>

       <div className="w-full py-6">
        <Clients />
      </div>

       <div className="w-full pt-6">
        <Footer />
      </div>

      
    </div>
  );
};

export default Home;
