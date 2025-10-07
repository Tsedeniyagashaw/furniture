import { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SectionTitle from "../SectionTitle/SectionTitle";
import { Star, Quote } from "lucide-react";

const Clients = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "John Doe",
      position: "CEO, TechCorp",
      image: "/images/jhon.jfif",
      feedback:
        "Absolutely love the products! High quality and fast delivery. The attention to detail is remarkable. Highly recommend to everyone looking for premium furniture.",
      rating: 5,
    },
    {
      id: 2,
      name: "Jane Smith",
      position: "Interior Designer, Studio Elite",
      image: "/images/jane.jfif",
      feedback:
        "Amazing service and exceptional craftsmanship. The products exceeded my expectations and transformed our office space completely.",
      rating: 5,
    },
    {
      id: 3,
      name: "Michael Lee",
      position: "Entrepreneur",
      image: "/images/james.jfif",
      feedback:
        "Outstanding shopping experience! The website is intuitive and products are top-notch. Customer service was incredibly helpful throughout.",
      rating: 4,
    },
    {
      id: 4,
      name: "Sarah Johnson",
      position: "Architect, Design Studio",
      image: "/images/jane.jfif",
      feedback:
        "The quality and design of the furniture is exceptional. Perfect blend of aesthetics and functionality. Will definitely order again!",
      rating: 5,
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    beforeChange: (_, next) => setCurrentSlide(next),
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={`${
          i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
        }`}
      />
    ));

  return (
    <section className="max-w-6xl mx-auto py-20 px-4">
      <SectionTitle
        title="What Our Clients Say"
        subtitle="Real experiences from our valued customers"
        textAlign="center"
        mb="mb-12"
      />

      <Slider {...settings}>
        {testimonials.map((client, index) => (
          <div key={client.id} className="px-3">
            <div
              className={`relative bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 ${
                currentSlide === index ? "scale-[1.02]" : ""
              }`}
            >
              <Quote
                size={80}
                className="absolute top-6 left-6 text-yellow-200 opacity-40"
              />

              <div className="flex flex-col items-center text-center relative z-10">
                <img
                  src={client.image}
                  alt={client.name}
                  className="w-20 h-20 rounded-full object-cover mb-4 border border-gray-200"
                />

                <div className="flex gap-1 mb-3">{renderStars(client.rating)}</div>

                <p className="text-gray-600 text-base leading-relaxed mb-6 max-w-md">
                  “{client.feedback}”
                </p>

                <h4 className="text-lg font-semibold text-gray-900">
                  {client.name}
                </h4>
                <p className="text-sm text-gray-500">{client.position}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center">
        {[
          { value: "10K+", label: "Happy Customers" },
          { value: "4.9/5", label: "Average Rating" },
          { value: "98%", label: "Would Recommend" },
        ].map((stat, i) => (
          <div key={i}>
            <div className="text-3xl font-semibold text-yellow-700">
              {stat.value}
            </div>
            <p className="text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>
      <div className="text-center mt-12">
        <button className="bg-yellow-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-all duration-300">
          Join Our Happy Customers
        </button>
      </div>
      <style>{`
        .slick-dots li button:before {
          font-size: 10px;
          color: #e8e350ff;
          opacity: 0.4;
        }
        .slick-dots li.slick-active button:before {
          color: #e2ad3bff;
          opacity: 1;
        }
      `}</style>
    </section>
  );
};

export default Clients;
